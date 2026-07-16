import { IUserRepository } from '@domain/repositories/IUserRepository';
import { IAuthRepository } from '@domain/repositories/IAuthRepository';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { JwtService } from '@infrastructure/services/JwtService';
import { AuthError, ForbiddenError } from '@shared/errors';

export class LoginUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly authRepo: IAuthRepository,
    private readonly cryptoService: CryptoService,
    private readonly jwtService: JwtService
  ) {}

  async execute(dto: any) {
    const user = await this.userRepo.findByEmail(dto.email);
    if (!user) {
      throw new AuthError('Credenciales inválidas');
    }

    if (!user.isActive) {
      throw new ForbiddenError('Tu cuenta ha sido desactivada.');
    }

    // Check account lock
    const now = new Date();
    if (user.lockedUntil && user.lockedUntil > now) {
      const waitTime = Math.ceil((user.lockedUntil.getTime() - now.getTime()) / 60000);
      throw new ForbiddenError(`Cuenta bloqueada. Intenta nuevamente en ${waitTime} minutos.`);
    }

    // Reset lock if expired
    if (user.lockedUntil && user.lockedUntil <= now) {
      await this.userRepo.updateLoginAttempts(user.id, 0, null);
      user.loginAttempts = 0;
      user.lockedUntil = null;
    }

    const isPasswordValid = await this.cryptoService.comparePassword(dto.password, user.password);
    if (!isPasswordValid) {
      const newAttempts = user.loginAttempts + 1;
      let lockedUntil: Date | null = null;

      if (newAttempts >= 5) {
        lockedUntil = new Date(now.getTime() + 15 * 60 * 1000); // lock 15 minutes
      }

      await this.userRepo.updateLoginAttempts(user.id, newAttempts, lockedUntil);

      if (newAttempts >= 5) {
        throw new ForbiddenError('Cuenta bloqueada. Intenta nuevamente en 15 minutos.');
      }

      throw new AuthError('Credenciales inválidas');
    }

    // Successful login: reset attempts
    await this.userRepo.updateLoginAttempts(user.id, 0, null);
    await this.userRepo.update(user.id, { lastLoginAt: new Date() });

    const accessToken = this.jwtService.generateAccessToken({
      sub: user.id,
      role: user.role,
    });

    const refreshTokenString = this.cryptoService.generateRandomToken();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await this.authRepo.createRefreshToken(user.id, refreshTokenString, expiresAt);

    return {
      user: {
        id: user.id,
        name: user.name,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken: refreshTokenString,
    };
  }
}
