import { IUserRepository } from '@domain/repositories/IUserRepository';
import { IAuthRepository } from '@domain/repositories/IAuthRepository';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { JwtService } from '@infrastructure/services/JwtService';
import { ConflictError } from '@shared/errors';
import { UserRole } from '@prisma/client';

export class RegisterCustomerUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly authRepo: IAuthRepository,
    private readonly cryptoService: CryptoService,
    private readonly jwtService: JwtService
  ) {}

  async execute(dto: any) {
    const existingUser = await this.userRepo.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictError('Este email ya está registrado.');
    }

    const hashedPassword = await this.cryptoService.hashPassword(dto.password);

    const user = await this.userRepo.create({
      name: dto.name,
      lastName: dto.lastName,
      email: dto.email,
      phone: dto.phone,
      password: hashedPassword,
      role: UserRole.CUSTOMER,
    });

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
