import { RefreshToken, PasswordReset } from '@prisma/client';
import { IAuthRepository } from '@domain/repositories/IAuthRepository';
import { prisma } from '../database/prisma.client';

export class PrismaAuthRepository implements IAuthRepository {
  async createRefreshToken(userId: string, token: string, expiresAt: Date): Promise<RefreshToken> {
    return prisma.refreshToken.create({
      data: {
        userId,
        token,
        expiresAt,
      },
    });
  }

  async findRefreshToken(token: string): Promise<RefreshToken | null> {
    return prisma.refreshToken.findUnique({
      where: { token },
    });
  }

  async revokeRefreshToken(id: string): Promise<void> {
    await prisma.refreshToken.update({
      where: { id },
      data: { isRevoked: true },
    });
  }

  async revokeAllUserTokens(userId: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { userId, isRevoked: false },
      data: { isRevoked: true },
    });
  }

  async revokeAllExcept(userId: string, currentTokenId: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: {
        userId,
        id: { not: currentTokenId },
        isRevoked: false,
      },
      data: { isRevoked: true },
    });
  }

  async createPasswordReset(userId: string, token: string, expiresAt: Date): Promise<PasswordReset> {
    return prisma.passwordReset.create({
      data: {
        userId,
        token,
        expiresAt,
      },
    });
  }

  async findPasswordReset(token: string): Promise<PasswordReset | null> {
    return prisma.passwordReset.findUnique({
      where: { token },
    });
  }

  async markPasswordResetUsed(id: string): Promise<void> {
    await prisma.passwordReset.update({
      where: { id },
      data: { usedAt: new Date() },
    });
  }
}
