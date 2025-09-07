import { ZodSchema, ZodError } from 'zod';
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
export function validateSchema<T>(schema: ZodSchema<T>, data: any): ValidationResult<T> {
  try {
    const validated = schema.parse(data);
    return {
      success: true,
      data: validated,
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        success: false,
        errors: error.errors.map((err: any) => ({
          field: err.path.join('.'),
          message: err.message,
          code: err.code,
        })),
      };
    }
    
    return {
      success: false,
      errors: [
        {
          field: 'unknown',
          message: 'Validation failed',
        },
      ],
    };
  }
}

/**
 * Create API error from validation errors
 */
export function createValidationError(errors: ValidationError[]): ApiError {
  return {
    type: 'VALIDATION_ERROR',
    title: 'Validation Failed',
    status: 400,
    detail: 'One or more validation errors occurred',
    errors,
  };
}

/**
 * Validate required environment variables
 */
export function validateEnvironment(requiredVars: string[]): void {
  const missing: string[] = [];
  
  for (const varName of requiredVars) {
    if (!process.env[varName]) {
      missing.push(varName);
    }
  }
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

/**
 * Validate file upload constraints
 */
export interface FileValidationOptions {
  maxSize?: number; // in bytes
  allowedTypes?: string[];
  allowedExtensions?: string[];
}

export function validateFile(
  filename: string,
  contentType: string,
  size: number,
  options: FileValidationOptions = {}
): ValidationResult<void> {
  const errors: ValidationError[] = [];

  // Check file size
  if (options.maxSize && size > options.maxSize) {
    errors.push({
      field: 'size',
      message: `File size ${size} bytes exceeds maximum allowed size of ${options.maxSize} bytes`,
    });
  }

  // Check content type
  if (options.allowedTypes && !options.allowedTypes.includes(contentType)) {
    errors.push({
      field: 'contentType',
      message: `Content type ${contentType} is not allowed. Allowed types: ${options.allowedTypes.join(', ')}`,
    });
  }

  // Check file extension
  if (options.allowedExtensions) {
    const extension = filename.split('.').pop()?.toLowerCase();
    if (!extension || !options.allowedExtensions.includes(extension)) {
      errors.push({
        field: 'filename',
        message: `File extension .${extension} is not allowed. Allowed extensions: ${options.allowedExtensions.join(', ')}`,
      });
    }
  }

  // Check for malicious filenames
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    errors.push({
      field: 'filename',
      message: 'Filename contains invalid characters',
    });
  }

  return {
    success: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
  };
}

/**
 * Validate date range
 */
export function validateDateRange(startDate: string, endDate: string): ValidationResult<void> {
  const errors: ValidationError[] = [];

  try {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime())) {
      errors.push({
        field: 'startDate',
        message: 'Invalid start date format',
      });
    }

    if (isNaN(end.getTime())) {
      errors.push({
        field: 'endDate',
        message: 'Invalid end date format',
      });
    }

    if (errors.length === 0 && start >= end) {
      errors.push({
        field: 'dateRange',
        message: 'Start date must be before end date',
      });
    }
  } catch (error) {
    errors.push({
      field: 'dateRange',
      message: 'Invalid date format',
    });
  }

  return {
    success: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
  };
}

/**
 * Validate permit work hours
 */
export function validatePermitHours(startDate: string, endDate: string, maxHours: number = 12): ValidationResult<void> {
  const errors: ValidationError[] = [];

  try {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      errors.push({
        field: 'dates',
        message: 'Invalid date format',
      });
      return { success: false, errors };
    }

    const durationHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);

    if (durationHours <= 0) {
      errors.push({
        field: 'duration',
        message: 'End time must be after start time',
      });
    }

    if (durationHours > maxHours) {
      errors.push({
        field: 'duration',
        message: `Permit duration of ${durationHours.toFixed(1)} hours exceeds maximum allowed duration of ${maxHours} hours`,
      });
    }

    // Check if permit spans more than one day (additional validation)
    if (start.toDateString() !== end.toDateString() && durationHours > 24) {
      errors.push({
        field: 'duration',
        message: 'Permits cannot span multiple days beyond 24 hours',
      });
    }
  } catch (error) {
    errors.push({
      field: 'dates',
      message: 'Error validating permit hours',
    });
  }

  return {
    success: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
  };
}

/**
 * Sanitize input to prevent injection attacks
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/['"]/g, '') // Remove quotes
    .replace(/[\\]/g, '') // Remove backslashes
    .trim();
}

/**
 * Validate business rules for incident severity vs potential impact
 */
export function validateIncidentSeverity(actualSeverity: number, potentialSeverity?: number): ValidationResult<void> {
  const errors: ValidationError[] = [];

  if (actualSeverity < 1 || actualSeverity > 5) {
    errors.push({
      field: 'severity',
      message: 'Severity must be between 1 and 5',
    });
  }

  if (potentialSeverity && (potentialSeverity < 1 || potentialSeverity > 5)) {
    errors.push({
      field: 'potentialSeverity',
      message: 'Potential severity must be between 1 and 5',
    });
  }

  if (potentialSeverity && actualSeverity > potentialSeverity) {
    errors.push({
      field: 'severity',
      message: 'Actual severity cannot be higher than potential severity',
    });
  }

  return {
    success: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
  };
}