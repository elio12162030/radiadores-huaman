import { IAuthRepository } from '@domain/repositories/IAuthRepository';

export class LogoutUseCase {
  constructor(private readonly authRepo: IAuthRepository) {}

  async execute(refreshToken: string): Promise<void> {
    const tokenRecord = await this.authRepo.findRefreshToken(refreshToken);
    if (tokenRecord) {
      await this.authRepo.revokeRefreshToken(tokenRecord.id);
    }
  }
}
