import { IUserRepository } from '@domain/repositories/IUserRepository';
import { UserRole } from '@prisma/client';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';

export class GetUsersUseCase {
  constructor(private readonly userRepo: IUserRepository) {}

  async execute(params: { page: number; limit: number; role?: UserRole }): Promise<PaginatedResult<any>> {
    const result = await this.userRepo.findAll(params);
    const meta = buildPaginationMeta(result.total, { page: params.page, limit: params.limit });

    return {
      data: result.data.map(u => ({
        id: u.id,
        name: u.name,
        lastName: u.lastName,
        email: u.email,
        phone: u.phone,
        role: u.role,
        isActive: u.isActive,
        lastLoginAt: u.lastLoginAt,
        createdAt: u.createdAt,
      })),
      meta,
    };
  }
}
