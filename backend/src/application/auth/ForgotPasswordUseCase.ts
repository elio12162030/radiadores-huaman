import { IUserRepository } from '@domain/repositories/IUserRepository';
import { IAuthRepository } from '@domain/repositories/IAuthRepository';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { EmailService } from '@infrastructure/services/EmailService';

export class ForgotPasswordUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly authRepo: IAuthRepository,
    private readonly cryptoService: CryptoService,
    private readonly emailService: EmailService
  ) {}

  async execute(dto: { email: string }): Promise<void> {
    const user = await this.userRepo.findByEmail(dto.email);
    if (!user || !user.isActive) {
      // Security: return silently to prevent user enumeration
      return;
    }

    const token = this.cryptoService.generateRandomToken();
    const expiresAt = new Date(Date.now() + 1 * 60 * 60 * 1000); // 1 hour

    await this.authRepo.createPasswordReset(user.id, token, expiresAt);

    await this.emailService.sendPasswordResetEmail(user.email, token);
  }
}
