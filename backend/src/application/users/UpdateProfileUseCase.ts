import { IUserRepository, UpdateUserData } from '@domain/repositories/IUserRepository';
import { NotFoundError } from '@shared/errors';

export class UpdateProfileUseCase {
  constructor(private readonly userRepo: IUserRepository) {}

  async execute(userId: string, dto: UpdateUserData) {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new NotFoundError('Usuario');
    }

    const updated = await this.userRepo.update(userId, dto);

    return {
      id: updated.id,
      name: updated.name,
      lastName: updated.lastName,
      email: updated.email,
      phone: updated.phone,
      role: updated.role,
    };
  }
}
