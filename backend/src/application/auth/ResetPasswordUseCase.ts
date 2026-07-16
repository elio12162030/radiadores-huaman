import { IUserRepository } from '@domain/repositories/IUserRepository';
import { IAuthRepository } from '@domain/repositories/IAuthRepository';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { ValidationError } from '@shared/errors';

export class ResetPasswordUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly authRepo: IAuthRepository,
    private readonly cryptoService: CryptoService
  ) {}

  async execute(dto: any): Promise<void> {
    const resetRecord = await this.authRepo.findPasswordReset(dto.token);
    if (!resetRecord) {
      throw new ValidationError('El enlace de recuperación es inválido.');
    }

    if (resetRecord.usedAt) {
      throw new ValidationError('Este enlace ya fue utilizado.');
    }

    if (resetRecord.expiresAt < new Date()) {
      throw new ValidationError('El enlace ha expirado. Solicite uno nuevo.');
    }

    const hashedPassword = await this.cryptoService.hashPassword(dto.password);

    await this.userRepo.update(resetRecord.userId, {
      password: hashedPassword,
    });

    await this.authRepo.markPasswordResetUsed(resetRecord.id);

    // Revoke all refresh tokens for security
    await this.authRepo.revokeAllUserTokens(resetRecord.userId);
  }
}
