import { IAuthRepository } from '@domain/repositories/IAuthRepository';
import { IUserRepository } from '@domain/repositories/IUserRepository';
import { JwtService } from '@infrastructure/services/JwtService';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { AuthError } from '@shared/errors';

export class RefreshTokenUseCase {
  constructor(
    private readonly authRepo: IAuthRepository,
    private readonly userRepo: IUserRepository,
    private readonly jwtService: JwtService,
    private readonly cryptoService: CryptoService
  ) {}

  async execute(refreshTokenString: string) {
    const tokenRecord = await this.authRepo.findRefreshToken(refreshTokenString);
    if (!tokenRecord || tokenRecord.isRevoked || tokenRecord.expiresAt < new Date()) {
      throw new AuthError('Token de actualización inválido o expirado.');
    }

    const user = await this.userRepo.findById(tokenRecord.userId);
    if (!user || !user.isActive) {
      throw new AuthError('Usuario inactivo o no encontrado.');
    }

    // Generate new tokens
    const newAccessToken = this.jwtService.generateAccessToken({
      sub: user.id,
      role: user.role,
    });

    const newRefreshTokenString = this.cryptoService.generateRandomToken();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    // Rotate refresh token: revoke old one, create new one
    await this.authRepo.revokeRefreshToken(tokenRecord.id);
    await this.authRepo.createRefreshToken(user.id, newRefreshTokenString, expiresAt);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshTokenString,
    };
  }
}
