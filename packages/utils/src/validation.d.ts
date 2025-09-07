import { ZodSchema } from 'zod';
import { ApiError } from '@kyntri/types';
/**
 * Validation result interface
 */
export interface ValidationResult<T> {
    success: boolean;
    data?: T;
    errors?: ValidationError[];
}
export interface ValidationError {
    field: string;
    message: string;
    code?: string;
}
/**
 * Validate data against Zod schema
 */
export declare function validateSchema<T>(schema: ZodSchema<T>, data: any): ValidationResult<T>;
/**
 * Create API error from validation errors
 */
export declare function createValidationError(errors: ValidationError[]): ApiError;
/**
 * Validate required environment variables
 */
export declare function validateEnvironment(requiredVars: string[]): void;
/**
 * Validate file upload constraints
 */
export interface FileValidationOptions {
    maxSize?: number;
    allowedTypes?: string[];
    allowedExtensions?: string[];
}
export declare function validateFile(filename: string, contentType: string, size: number, options?: FileValidationOptions): ValidationResult<void>;
/**
 * Validate date range
 */
export declare function validateDateRange(startDate: string, endDate: string): ValidationResult<void>;
/**
 * Validate permit work hours
 */
export declare function validatePermitHours(startDate: string, endDate: string, maxHours?: number): ValidationResult<void>;
/**
 * Sanitize input to prevent injection attacks
 */
export declare function sanitizeInput(input: string): string;
/**
 * Validate business rules for incident severity vs potential impact
 */
export declare function validateIncidentSeverity(actualSeverity: number, potentialSeverity?: number): ValidationResult<void>;
//# sourceMappingURL=validation.d.ts.map