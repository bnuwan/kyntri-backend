/**
 * Generate a hash chain for audit integrity
 * Each audit log entry includes a hash of the previous entry
 */
export declare class AuditHashChain {
    private previousHash;
    constructor(initialHash?: string);
    /**
     * Generate hash for audit entry
     */
    generateHash(data: any): string;
    /**
     * Verify hash chain integrity
     */
    verifyHash(data: any, hash: string, previousHash: string): boolean;
    /**
     * Get current hash for chaining
     */
    getCurrentHash(): string;
}
/**
 * Hash sensitive data for storage
 */
export declare function hashSensitiveData(data: string, salt?: string): string;
/**
 * Generate a secure random string
 */
export declare function generateSecureRandom(length?: number): string;
/**
 * Create HMAC signature for webhook verification
 */
export declare function createHmacSignature(payload: string, secret: string): string;
/**
 * Verify HMAC signature
 */
export declare function verifyHmacSignature(payload: string, signature: string, secret: string): boolean;
/**
 * Mask sensitive information in logs
 */
export declare function maskSensitiveData(data: any, sensitiveFields?: string[]): any;
/**
 * Generate a checksum for data integrity
 */
export declare function generateChecksum(data: any): string;
/**
 * Verify data integrity using checksum
 */
export declare function verifyChecksum(data: any, expectedChecksum: string): boolean;
//# sourceMappingURL=crypto.d.ts.map