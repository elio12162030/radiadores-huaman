import { IUserRepository } from '@domain/repositories/IUserRepository';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { ConflictError } from '@shared/errors';
import { UserRole } from '@prisma/client';

export class CreateAdminUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly cryptoService: CryptoService
  ) {}

  async execute(dto: any) {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) {
      throw new ConflictError('Este correo electrónico ya está registrado.');
    }

    const hashedPassword = await this.cryptoService.hashPassword(dto.password);

    const admin = await this.userRepo.create({
      name: dto.name,
      lastName: dto.lastName,
      email: dto.email,
      password: hashedPassword,
      phone: dto.phone,
      role: UserRole.ADMIN,
    });

    return {
      id: admin.id,
      name: admin.name,
      lastName: admin.lastName,
      email: admin.email,
      phone: admin.phone,
      role: admin.role,
      isActive: admin.isActive,
      createdAt: admin.createdAt,
    };
  }
}
