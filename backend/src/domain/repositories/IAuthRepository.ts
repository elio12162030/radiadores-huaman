import { RefreshToken, PasswordReset } from '@prisma/client';

export interface IAuthRepository {
  // Refresh tokens
  createRefreshToken(userId: string, token: string, expiresAt: Date): Promise<RefreshToken>;
  findRefreshToken(token: string): Promise<RefreshToken | null>;
  revokeRefreshToken(id: string): Promise<void>;
  revokeAllUserTokens(userId: string): Promise<void>;
  revokeAllExcept(userId: string, currentTokenId: string): Promise<void>;

  // Password resets
  createPasswordReset(userId: string, token: string, expiresAt: Date): Promise<PasswordReset>;
  findPasswordReset(token: string): Promise<PasswordReset | null>;
  markPasswordResetUsed(id: string): Promise<void>;
}
