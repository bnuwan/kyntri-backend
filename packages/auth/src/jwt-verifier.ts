import { CognitoJwtVerifier } from 'aws-jwt-verify';
import { JWTPayload, AuthContext, UserRole } from '@kyntri/types';

export interface JwtVerifierConfig {
  userPoolId: string;
  clientId: string;
  tokenUse?: 'access' | 'id';
}

export class KyntriJwtVerifier {
  private verifier: any;

  constructor(config: JwtVerifierConfig) {
    this.verifier = CognitoJwtVerifier.create({
      userPoolId: config.userPoolId,
      clientId: config.clientId,
      tokenUse: config.tokenUse || 'access',
    });
  }

  async verifyToken(token: string): Promise<JWTPayload> {
    try {
      const payload = await this.verifier.verify(token);
      return payload as JWTPayload;
    } catch (error) {
      throw new Error(`Token verification failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  createAuthContext(payload: JWTPayload): AuthContext {
    const siteIds = payload['custom:siteIds']
      ? payload['custom:siteIds'].split(',')
      : [];

    return {
      userId: payload.sub,
      email: payload.email,
      tenantId: payload['custom:tenantId'],
      role: payload['custom:role'],
      siteIds,
      isAuthenticated: true,
    };
  }

  async authenticate(token: string): Promise<AuthContext> {
    if (!token) {
      throw new Error('No token provided');
    }

    // Remove Bearer prefix if present
    const cleanToken = token.replace(/^Bearer\s+/, '');
    
    const payload = await this.verifyToken(cleanToken);
    return this.createAuthContext(payload);
  }
}