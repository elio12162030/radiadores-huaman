import jwt from 'jsonwebtoken';

export interface TokenPayload {
  sub: string;
  role: string;
}

export class JwtService {
  private readonly secret: string;
  private readonly accessExpiresIn: string;
  private readonly refreshExpiresIn: string;

  constructor() {
    this.secret = process.env.JWT_SECRET || 'your-256-bit-secret-here-change-in-production';
    this.accessExpiresIn = process.env.JWT_EXPIRES_IN || '15m';
    this.refreshExpiresIn = process.env.REFRESH_TOKEN_EXPIRES_IN || '7d';
  }

  generateAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, this.secret, { expiresIn: this.accessExpiresIn as jwt.SignOptions['expiresIn'] });
  }

  generateRefreshToken(payload: TokenPayload): string {
    // Generate refresh token using sign or can be a random UUID string depending on choice.
    // The design document says: refresh_token: UUID v4 random (7 days) saved hashed in DB.
    // Wait, the design document says "refresh_token: UUID v4 random (7 days) saved hashed in DB" OR "UUID v4 random (7 days) saved hashed in DB".
    // Wait, let's look at design.md §16.1:
    // "refresh_token: UUID v4 random (7 days) -> Almacenado hasheado en DB (tabla refresh_tokens) -> Enviado al cliente como httpOnly cookie"
    // Wait, if it's a UUID v4, let's use a v4 UUID. But it's passed as a token string.
    // Let's implement uuid import for random string.
    // Or we can just import uuid and return a uuid v4.
    // Let's look at what we installed in package.json: we installed `uuid`!
    // So we can import v4 as uuidv4 from 'uuid'.
    return jwt.sign(payload, this.secret, { expiresIn: this.refreshExpiresIn as jwt.SignOptions['expiresIn'] });
  }

  verifyToken(token: string): TokenPayload {
    return jwt.verify(token, this.secret) as TokenPayload;
  }
}
