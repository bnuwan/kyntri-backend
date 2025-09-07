import * as CryptoJS from 'crypto-js';

/**
 * Generate a hash chain for audit integrity
 * Each audit log entry includes a hash of the previous entry
 */
export class AuditHashChain {
  private previousHash: string;

  constructor(initialHash?: string) {
    this.previousHash = initialHash || '0';
  }

  /**
   * Generate hash for audit entry
   */
  generateHash(data: any): string {
    const dataString = JSON.stringify(data);
    const combinedData = `${this.previousHash}:${dataString}`;
    const hash = CryptoJS.SHA256(combinedData).toString();
    this.previousHash = hash;
    return hash;
  }

  /**
   * Verify hash chain integrity
   */
  verifyHash(data: any, hash: string, previousHash: string): boolean {
    const dataString = JSON.stringify(data);
    const combinedData = `${previousHash}:${dataString}`;
    const expectedHash = CryptoJS.SHA256(combinedData).toString();
    return hash === expectedHash;
  }

  /**
   * Get current hash for chaining
   */
  getCurrentHash(): string {
    return this.previousHash;
  }
}

/**
 * Hash sensitive data for storage
 */
export function hashSensitiveData(data: string, salt?: string): string {
  const saltToUse = salt || CryptoJS.lib.WordArray.random(128/8).toString();
  return CryptoJS.PBKDF2(data, saltToUse, {
    keySize: 256/32,
    iterations: 10000
  }).toString();
}

/**
 * Generate a secure random string
 */
export function generateSecureRandom(length: number = 32): string {
  return CryptoJS.lib.WordArray.random(length).toString();
}

/**
 * Create HMAC signature for webhook verification
 */
export function createHmacSignature(payload: string, secret: string): string {
  return CryptoJS.HmacSHA256(payload, secret).toString();
}

/**
 * Verify HMAC signature
 */
export function verifyHmacSignature(payload: string, signature: string, secret: string): boolean {
  const expectedSignature = createHmacSignature(payload, secret);
  return signature === expectedSignature;
}

/**
 * Mask sensitive information in logs
 */
export function maskSensitiveData(data: any, sensitiveFields: string[] = ['password', 'token', 'secret', 'key']): any {
  if (typeof data === 'string') {
    return data.replace(/./g, '*');
  }

  if (Array.isArray(data)) {
    return data.map(item => maskSensitiveData(item, sensitiveFields));
  }

  if (typeof data === 'object' && data !== null) {
    const masked = { ...data };
    for (const key in masked) {
      if (sensitiveFields.some(field => key.toLowerCase().includes(field.toLowerCase()))) {
        if (typeof masked[key] === 'string') {
          masked[key] = '*'.repeat(masked[key].length);
        } else {
          masked[key] = '***MASKED***';
        }
      } else if (typeof masked[key] === 'object') {
        masked[key] = maskSensitiveData(masked[key], sensitiveFields);
      }
    }
    return masked;
  }

  return data;
}

/**
 * Generate a checksum for data integrity
 */
export function generateChecksum(data: any): string {
  const dataString = typeof data === 'string' ? data : JSON.stringify(data);
  return CryptoJS.MD5(dataString).toString();
}

/**
 * Verify data integrity using checksum
 */
export function verifyChecksum(data: any, expectedChecksum: string): boolean {
  const actualChecksum = generateChecksum(data);
  return actualChecksum === expectedChecksum;
}