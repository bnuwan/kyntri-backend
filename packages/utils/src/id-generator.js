"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateInspectionNumber = exports.generateActionNumber = exports.generateIncidentNumber = exports.generatePermitNumber = exports.generateTenantScopedId = exports.generateCorrelationId = exports.extractTimestamp = exports.generateIdWithTimestamp = exports.generateId = void 0;
const ulid_1 = require("ulid");
/**
 * Generate a ULID (Universally Unique Lexicographically Sortable Identifier)
 * ULIDs are preferred over UUIDs for better database performance and natural sorting
 */
function generateId() {
    return (0, ulid_1.ulid)();
}
exports.generateId = generateId;
/**
 * Generate a ULID with a specific timestamp
 */
function generateIdWithTimestamp(timestamp) {
    return (0, ulid_1.ulid)(timestamp);
}
exports.generateIdWithTimestamp = generateIdWithTimestamp;
/**
 * Extract timestamp from ULID
 */
function extractTimestamp(id) {
    // ULID timestamp is the first 10 characters (48 bits)
    const timestampPart = id.substring(0, 10);
    let timestamp = 0;
    const chars = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
    for (let i = 0; i < timestampPart.length; i++) {
        const char = timestampPart[i];
        const value = chars.indexOf(char);
        timestamp = timestamp * 32 + value;
    }
    return timestamp;
}
exports.extractTimestamp = extractTimestamp;
/**
 * Generate a correlation ID for tracing requests
 */
function generateCorrelationId() {
    return `corr_${generateId()}`;
}
exports.generateCorrelationId = generateCorrelationId;
/**
 * Generate a tenant-scoped entity ID
 */
function generateTenantScopedId(entityType, tenantId) {
    return `${entityType.toUpperCase()}#${tenantId}#${generateId()}`;
}
exports.generateTenantScopedId = generateTenantScopedId;
/**
 * Generate a permit number with specific format
 * Format: PTW-YYYY-NNNNNN (e.g., PTW-2024-000001)
 */
function generatePermitNumber(year) {
    const currentYear = year || new Date().getFullYear();
    const timestamp = Date.now();
    const randomPart = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
    return `PTW-${currentYear}-${randomPart}`;
}
exports.generatePermitNumber = generatePermitNumber;
/**
 * Generate an incident reference number
 * Format: INC-YYYY-MM-NNNNNN (e.g., INC-2024-03-000001)
 */
function generateIncidentNumber(date) {
    const now = date || new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const timestamp = now.getTime();
    const randomPart = (timestamp % 999999).toString().padStart(6, '0');
    return `INC-${year}-${month}-${randomPart}`;
}
exports.generateIncidentNumber = generateIncidentNumber;
/**
 * Generate an action reference number
 * Format: ACT-YYYY-NNNNNN (e.g., ACT-2024-000001)
 */
function generateActionNumber(year) {
    const currentYear = year || new Date().getFullYear();
    const timestamp = Date.now();
    const randomPart = (timestamp % 999999).toString().padStart(6, '0');
    return `ACT-${currentYear}-${randomPart}`;
}
exports.generateActionNumber = generateActionNumber;
/**
 * Generate an inspection reference number
 * Format: INS-YYYY-MM-NNNNNN (e.g., INS-2024-03-000001)
 */
function generateInspectionNumber(date) {
    const now = date || new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const timestamp = now.getTime();
    const randomPart = (timestamp % 999999).toString().padStart(6, '0');
    return `INS-${year}-${month}-${randomPart}`;
}
exports.generateInspectionNumber = generateInspectionNumber;
//# sourceMappingURL=id-generator.js.map