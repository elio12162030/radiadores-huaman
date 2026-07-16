import { IUserRepository } from '@domain/repositories/IUserRepository';
import { NotFoundError, BusinessRuleError } from '@shared/errors';

export class ToggleUserStatusUseCase {
  constructor(private readonly userRepo: IUserRepository) {}

  async execute(targetUserId: string, requestUserId: string, isActive: boolean) {
    if (targetUserId === requestUserId) {
      throw new BusinessRuleError('No puedes desactivar tu propia cuenta.');
    }

    const user = await this.userRepo.findById(targetUserId);
    if (!user) {
      throw new NotFoundError('Usuario');
    }

    const updated = await this.userRepo.update(targetUserId, { isActive });
    return {
      id: updated.id,
      email: updated.email,
      isActive: updated.isActive,
    };
  }
}
