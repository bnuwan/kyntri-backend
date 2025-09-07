"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteSchema = exports.TenantSchema = exports.UserSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
const enums_1 = require("../enums");
exports.UserSchema = common_1.BaseEntitySchema.extend({
    email: zod_1.z.string().email(),
    username: zod_1.z.string(),
    firstName: zod_1.z.string(),
    lastName: zod_1.z.string(),
    role: zod_1.z.nativeEnum(enums_1.UserRole),
    isActive: zod_1.z.boolean(),
    lastLoginAt: zod_1.z.string().datetime().optional(),
    siteIds: zod_1.z.array(zod_1.z.string()),
    phoneNumber: zod_1.z.string().optional(),
    employeeId: zod_1.z.string().optional(),
    department: zod_1.z.string().optional(),
    supervisor: zod_1.z.string().optional(),
    mfaEnabled: zod_1.z.boolean(),
    preferences: zod_1.z.object({
        language: zod_1.z.string().default('en'),
        timezone: zod_1.z.string().default('UTC'),
        notifications: zod_1.z.object({
            email: zod_1.z.boolean().default(true),
            sms: zod_1.z.boolean().default(false),
            push: zod_1.z.boolean().default(true),
        }),
    }).optional(),
});
exports.TenantSchema = common_1.BaseEntitySchema.extend({
    name: zod_1.z.string(),
    domain: zod_1.z.string(),
    isActive: zod_1.z.boolean(),
    settings: zod_1.z.object({
        features: zod_1.z.object({
            aiAssisted: zod_1.z.boolean().default(true),
            workflowApprovals: zod_1.z.boolean().default(true),
            advancedReporting: zod_1.z.boolean().default(false),
        }),
        security: zod_1.z.object({
            passwordPolicy: zod_1.z.object({
                minLength: zod_1.z.number().default(12),
                requireUppercase: zod_1.z.boolean().default(true),
                requireLowercase: zod_1.z.boolean().default(true),
                requireNumbers: zod_1.z.boolean().default(true),
                requireSymbols: zod_1.z.boolean().default(true),
            }),
            sessionTimeout: zod_1.z.number().default(3600),
            mfaRequired: zod_1.z.boolean().default(false),
        }),
        compliance: zod_1.z.object({
            standards: zod_1.z.array(zod_1.z.string()).default(['ISO45001']),
            retentionPeriod: zod_1.z.number().default(2555), // 7 years in days
        }),
    }),
    billingInfo: zod_1.z.object({
        plan: zod_1.z.enum(['BASIC', 'PROFESSIONAL', 'ENTERPRISE']),
        maxUsers: zod_1.z.number(),
        maxSites: zod_1.z.number(),
    }).optional(),
});
exports.SiteSchema = common_1.BaseEntitySchema.extend({
    name: zod_1.z.string(),
    code: zod_1.z.string(),
    description: zod_1.z.string().optional(),
    address: zod_1.z.object({
        street: zod_1.z.string(),
        city: zod_1.z.string(),
        state: zod_1.z.string(),
        zipCode: zod_1.z.string(),
        country: zod_1.z.string(),
    }),
    timezone: zod_1.z.string(),
    isActive: zod_1.z.boolean(),
    managerIds: zod_1.z.array(zod_1.z.string()),
    emergencyContacts: zod_1.z.array(zod_1.z.object({
        name: zod_1.z.string(),
        role: zod_1.z.string(),
        phone: zod_1.z.string(),
        email: zod_1.z.string().email(),
    })),
});
//# sourceMappingURL=user.js.map