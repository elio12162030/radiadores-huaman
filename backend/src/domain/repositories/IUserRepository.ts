import { User, UserRole } from '@prisma/client';

export interface CreateUserData {
  name: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  role?: UserRole;
}

export interface UpdateUserData {
  name?: string;
  lastName?: string;
  phone?: string;
}

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserData): Promise<User>;
  update(id: string, data: Partial<User>): Promise<User>;
  updateLoginAttempts(id: string, attempts: number, lockedUntil: Date | null): Promise<void>;
  findAll(params: { page: number; limit: number; role?: UserRole }): Promise<{ data: User[]; total: number }>;
  countByRole(role: UserRole): Promise<number>;
}
