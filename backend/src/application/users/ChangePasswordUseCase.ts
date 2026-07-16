import { IUserRepository } from '@domain/repositories/IUserRepository';
import { IAuthRepository } from '@domain/repositories/IAuthRepository';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { NotFoundError, ValidationError } from '@shared/errors';

interface ChangePasswordDto {
  oldPassword: string;
  newPassword: string;
  currentRefreshToken?: string;
}

export class ChangePasswordUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly authRepo: IAuthRepository,
    private readonly cryptoService: CryptoService
  ) {}

  async execute(userId: string, dto: ChangePasswordDto): Promise<void> {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new NotFoundError('Usuario');
    }

    const isOldPasswordCorrect = await this.cryptoService.comparePassword(dto.oldPassword, user.password);
    if (!isOldPasswordCorrect) {
      throw new ValidationError('La contraseña antigua es incorrecta.', [
        { field: 'oldPassword', message: 'Contraseña incorrecta' }
      ]);
    }

    const newHashedPassword = await this.cryptoService.hashPassword(dto.newPassword);

    await this.userRepo.update(userId, {
      password: newHashedPassword,
    });

    if (dto.currentRefreshToken) {
      const currentToken = await this.authRepo.findRefreshToken(dto.currentRefreshToken);
      if (currentToken && currentToken.userId === userId && !currentToken.isRevoked) {
        await this.authRepo.revokeAllExcept(userId, currentToken.id);
        return;
      }
    }

    await this.authRepo.revokeAllUserTokens(userId);
  }
}
