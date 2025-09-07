import { ulid } from 'ulid';

/**
 * Generate a ULID (Universally Unique Lexicographically Sortable Identifier)
 * ULIDs are preferred over UUIDs for better database performance and natural sorting
 */
export function generateId(): string {
  return ulid();
}

/**
 * Generate a ULID with a specific timestamp
 */
export function generateIdWithTimestamp(timestamp: number): string {
  return ulid(timestamp);
}

/**
 * Extract timestamp from ULID
 */
export function extractTimestamp(id: string): number {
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

/**
 * Generate a correlation ID for tracing requests
 */
export function generateCorrelationId(): string {
  return `corr_${generateId()}`;
}

/**
 * Generate a tenant-scoped entity ID
 */
export function generateTenantScopedId(entityType: string, tenantId: string): string {
  return `${entityType.toUpperCase()}#${tenantId}#${generateId()}`;
}

/**
 * Generate a permit number with specific format
 * Format: PTW-YYYY-NNNNNN (e.g., PTW-2024-000001)
 */
export function generatePermitNumber(year?: number): string {
  const currentYear = year || new Date().getFullYear();
  const timestamp = Date.now();
  const randomPart = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
  return `PTW-${currentYear}-${randomPart}`;
}

/**
 * Generate an incident reference number
 * Format: INC-YYYY-MM-NNNNNN (e.g., INC-2024-03-000001)
 */
export function generateIncidentNumber(date?: Date): string {
  const now = date || new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const timestamp = now.getTime();
  const randomPart = (timestamp % 999999).toString().padStart(6, '0');
  return `INC-${year}-${month}-${randomPart}`;
}

/**
 * Generate an action reference number
 * Format: ACT-YYYY-NNNNNN (e.g., ACT-2024-000001)
 */
export function generateActionNumber(year?: number): string {
  const currentYear = year || new Date().getFullYear();
  const timestamp = Date.now();
  const randomPart = (timestamp % 999999).toString().padStart(6, '0');
  return `ACT-${currentYear}-${randomPart}`;
}

/**
 * Generate an inspection reference number
 * Format: INS-YYYY-MM-NNNNNN (e.g., INS-2024-03-000001)
 */
export function generateInspectionNumber(date?: Date): string {
  const now = date || new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const timestamp = now.getTime();
  const randomPart = (timestamp % 999999).toString().padStart(6, '0');
  return `INS-${year}-${month}-${randomPart}`;
}