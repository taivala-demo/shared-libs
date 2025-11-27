import jwt from 'jsonwebtoken';

export interface JwtConfig {
  secret: string;
  expiresIn: string;
  issuer: string;
}

export interface TokenPayload {
  sub: string;
  email: string;
  roles: string[];
  iat: number;
  exp: number;
  iss: string;
}

/**
 * Creates a JWT token signer with the given configuration.
 */
export function createTokenSigner(config: JwtConfig) {
  return function sign(payload: Omit<TokenPayload, 'iat' | 'exp' | 'iss'>): string {
    return jwt.sign(payload, config.secret, {
      expiresIn: config.expiresIn,
      issuer: config.issuer,
    });
  };
}

/**
 * Creates a JWT token verifier with the given configuration.
 */
export function createTokenVerifier(config: JwtConfig) {
  return function verify(token: string): TokenPayload {
    return jwt.verify(token, config.secret, {
      issuer: config.issuer,
    }) as TokenPayload;
  };
}

/**
 * Decodes a JWT token without verification.
 * Useful for reading claims from expired tokens.
 */
export function decodeToken(token: string): TokenPayload | null {
  try {
    return jwt.decode(token) as TokenPayload;
  } catch {
    return null;
  }
}
