import { JWTPayload, AuthContext } from '@kyntri/types';
export interface JwtVerifierConfig {
    userPoolId: string;
    clientId: string;
    tokenUse?: 'access' | 'id';
}
export declare class KyntriJwtVerifier {
    private verifier;
    constructor(config: JwtVerifierConfig);
    verifyToken(token: string): Promise<JWTPayload>;
    createAuthContext(payload: JWTPayload): AuthContext;
    authenticate(token: string): Promise<AuthContext>;
}
//# sourceMappingURL=jwt-verifier.d.ts.map