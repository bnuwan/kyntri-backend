"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateIncidentSeverity = exports.sanitizeInput = exports.validatePermitHours = exports.validateDateRange = exports.validateFile = exports.validateEnvironment = exports.createValidationError = exports.validateSchema = void 0;
const zod_1 = require("zod");
/**
 * Validate data against Zod schema
 */
function validateSchema(schema, data) {
    try {
        const validated = schema.parse(data);
        return {
            success: true,
            data: validated,
        };
    }
    catch (error) {
        if (error instanceof zod_1.ZodError) {
            return {
                success: false,
                errors: error.errors.map((err) => ({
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
exports.validateSchema = validateSchema;
/**
 * Create API error from validation errors
 */
function createValidationError(errors) {
    return {
        type: 'VALIDATION_ERROR',
        title: 'Validation Failed',
        status: 400,
        detail: 'One or more validation errors occurred',
        errors,
    };
}
exports.createValidationError = createValidationError;
/**
 * Validate required environment variables
 */
function validateEnvironment(requiredVars) {
    const missing = [];
    for (const varName of requiredVars) {
        if (!process.env[varName]) {
            missing.push(varName);
        }
    }
    if (missing.length > 0) {
        throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
}
exports.validateEnvironment = validateEnvironment;
function validateFile(filename, contentType, size, options = {}) {
    const errors = [];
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
exports.validateFile = validateFile;
/**
 * Validate date range
 */
function validateDateRange(startDate, endDate) {
    const errors = [];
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
    }
    catch (error) {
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
exports.validateDateRange = validateDateRange;
/**
 * Validate permit work hours
 */
function validatePermitHours(startDate, endDate, maxHours = 12) {
    const errors = [];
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
    }
    catch (error) {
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
exports.validatePermitHours = validatePermitHours;
/**
 * Sanitize input to prevent injection attacks
 */
function sanitizeInput(input) {
    return input
        .replace(/[<>]/g, '') // Remove potential HTML tags
        .replace(/['"]/g, '') // Remove quotes
        .replace(/[\\]/g, '') // Remove backslashes
        .trim();
}
exports.sanitizeInput = sanitizeInput;
/**
 * Validate business rules for incident severity vs potential impact
 */
function validateIncidentSeverity(actualSeverity, potentialSeverity) {
    const errors = [];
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
exports.validateIncidentSeverity = validateIncidentSeverity;
//# sourceMappingURL=validation.js.map