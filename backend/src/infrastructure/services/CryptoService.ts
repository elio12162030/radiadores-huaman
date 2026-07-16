import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

export class CryptoService {
  private readonly saltRounds = 12;

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  generateUUID(): string {
    return uuidv4();
  }

  generateRandomToken(): string {
    return uuidv4();
  }
}
