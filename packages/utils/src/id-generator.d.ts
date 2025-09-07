/**
 * Generate a ULID (Universally Unique Lexicographically Sortable Identifier)
 * ULIDs are preferred over UUIDs for better database performance and natural sorting
 */
export declare function generateId(): string;
/**
 * Generate a ULID with a specific timestamp
 */
export declare function generateIdWithTimestamp(timestamp: number): string;
/**
 * Extract timestamp from ULID
 */
export declare function extractTimestamp(id: string): number;
/**
 * Generate a correlation ID for tracing requests
 */
export declare function generateCorrelationId(): string;
/**
 * Generate a tenant-scoped entity ID
 */
export declare function generateTenantScopedId(entityType: string, tenantId: string): string;
/**
 * Generate a permit number with specific format
 * Format: PTW-YYYY-NNNNNN (e.g., PTW-2024-000001)
 */
export declare function generatePermitNumber(year?: number): string;
/**
 * Generate an incident reference number
 * Format: INC-YYYY-MM-NNNNNN (e.g., INC-2024-03-000001)
 */
export declare function generateIncidentNumber(date?: Date): string;
/**
 * Generate an action reference number
 * Format: ACT-YYYY-NNNNNN (e.g., ACT-2024-000001)
 */
export declare function generateActionNumber(year?: number): string;
/**
 * Generate an inspection reference number
 * Format: INS-YYYY-MM-NNNNNN (e.g., INS-2024-03-000001)
 */
export declare function generateInspectionNumber(date?: Date): string;
//# sourceMappingURL=id-generator.d.ts.map