"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyChecksum = exports.generateChecksum = exports.maskSensitiveData = exports.verifyHmacSignature = exports.createHmacSignature = exports.generateSecureRandom = exports.hashSensitiveData = exports.AuditHashChain = void 0;
const CryptoJS = __importStar(require("crypto-js"));
/**
 * Generate a hash chain for audit integrity
 * Each audit log entry includes a hash of the previous entry
 */
class AuditHashChain {
    constructor(initialHash) {
        this.previousHash = initialHash || '0';
    }
    /**
     * Generate hash for audit entry
     */
    generateHash(data) {
        const dataString = JSON.stringify(data);
        const combinedData = `${this.previousHash}:${dataString}`;
        const hash = CryptoJS.SHA256(combinedData).toString();
        this.previousHash = hash;
        return hash;
    }
    /**
     * Verify hash chain integrity
     */
    verifyHash(data, hash, previousHash) {
        const dataString = JSON.stringify(data);
        const combinedData = `${previousHash}:${dataString}`;
        const expectedHash = CryptoJS.SHA256(combinedData).toString();
        return hash === expectedHash;
    }
    /**
     * Get current hash for chaining
     */
    getCurrentHash() {
        return this.previousHash;
    }
}
exports.AuditHashChain = AuditHashChain;
/**
 * Hash sensitive data for storage
 */
function hashSensitiveData(data, salt) {
    const saltToUse = salt || CryptoJS.lib.WordArray.random(128 / 8).toString();
    return CryptoJS.PBKDF2(data, saltToUse, {
        keySize: 256 / 32,
        iterations: 10000
    }).toString();
}
exports.hashSensitiveData = hashSensitiveData;
/**
 * Generate a secure random string
 */
function generateSecureRandom(length = 32) {
    return CryptoJS.lib.WordArray.random(length).toString();
}
exports.generateSecureRandom = generateSecureRandom;
/**
 * Create HMAC signature for webhook verification
 */
function createHmacSignature(payload, secret) {
    return CryptoJS.HmacSHA256(payload, secret).toString();
}
exports.createHmacSignature = createHmacSignature;
/**
 * Verify HMAC signature
 */
function verifyHmacSignature(payload, signature, secret) {
    const expectedSignature = createHmacSignature(payload, secret);
    return signature === expectedSignature;
}
exports.verifyHmacSignature = verifyHmacSignature;
/**
 * Mask sensitive information in logs
 */
function maskSensitiveData(data, sensitiveFields = ['password', 'token', 'secret', 'key']) {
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
                }
                else {
                    masked[key] = '***MASKED***';
                }
            }
            else if (typeof masked[key] === 'object') {
                masked[key] = maskSensitiveData(masked[key], sensitiveFields);
            }
        }
        return masked;
    }
    return data;
}
exports.maskSensitiveData = maskSensitiveData;
/**
 * Generate a checksum for data integrity
 */
function generateChecksum(data) {
    const dataString = typeof data === 'string' ? data : JSON.stringify(data);
    return CryptoJS.MD5(dataString).toString();
}
exports.generateChecksum = generateChecksum;
/**
 * Verify data integrity using checksum
 */
function verifyChecksum(data, expectedChecksum) {
    const actualChecksum = generateChecksum(data);
    return actualChecksum === expectedChecksum;
}
exports.verifyChecksum = verifyChecksum;
//# sourceMappingURL=crypto.js.map