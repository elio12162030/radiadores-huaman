import { User, UserRole } from '@prisma/client';
import { IUserRepository, CreateUserData } from '@domain/repositories/IUserRepository';
import { prisma } from '../database/prisma.client';

export class PrismaUserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async create(data: CreateUserData): Promise<User> {
    return prisma.user.create({
      data: {
        name: data.name,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: data.role || UserRole.CUSTOMER,
      },
    });
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    return prisma.user.update({
      where: { id },
      data,
    });
  }

  async updateLoginAttempts(id: string, attempts: number, lockedUntil: Date | null): Promise<void> {
    await prisma.user.update({
      where: { id },
      data: {
        loginAttempts: attempts,
        lockedUntil: lockedUntil,
      },
    });
  }

  async findAll(params: { page: number; limit: number; role?: UserRole }): Promise<{ data: User[]; total: number }> {
    const { page, limit, role } = params;
    const where: any = {};
    if (role) {
      where.role = role;
    }

    const [data, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    return { data, total };
  }

  async countByRole(role: UserRole): Promise<number> {
    return prisma.user.count({
      where: { role },
    });
  }
}
