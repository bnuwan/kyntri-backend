"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KyntriJwtVerifier = void 0;
const aws_jwt_verify_1 = require("aws-jwt-verify");
class KyntriJwtVerifier {
    constructor(config) {
        this.verifier = aws_jwt_verify_1.CognitoJwtVerifier.create({
            userPoolId: config.userPoolId,
            clientId: config.clientId,
            tokenUse: config.tokenUse || 'access',
        });
    }
    async verifyToken(token) {
        try {
            const payload = await this.verifier.verify(token);
            return payload;
        }
        catch (error) {
            throw new Error(`Token verification failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    createAuthContext(payload) {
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
    async authenticate(token) {
        if (!token) {
            throw new Error('No token provided');
        }
        // Remove Bearer prefix if present
        const cleanToken = token.replace(/^Bearer\s+/, '');
        const payload = await this.verifyToken(cleanToken);
        return this.createAuthContext(payload);
    }
}
exports.KyntriJwtVerifier = KyntriJwtVerifier;
//# sourceMappingURL=jwt-verifier.js.map