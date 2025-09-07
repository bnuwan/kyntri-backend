import { z } from 'zod';
import { UserRole } from '../enums';
export declare const UserSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    email: z.ZodString;
    username: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    role: z.ZodNativeEnum<typeof UserRole>;
    isActive: z.ZodBoolean;
    lastLoginAt: z.ZodOptional<z.ZodString>;
    siteIds: z.ZodArray<z.ZodString, "many">;
    phoneNumber: z.ZodOptional<z.ZodString>;
    employeeId: z.ZodOptional<z.ZodString>;
    department: z.ZodOptional<z.ZodString>;
    supervisor: z.ZodOptional<z.ZodString>;
    mfaEnabled: z.ZodBoolean;
    preferences: z.ZodOptional<z.ZodObject<{
        language: z.ZodDefault<z.ZodString>;
        timezone: z.ZodDefault<z.ZodString>;
        notifications: z.ZodObject<{
            email: z.ZodDefault<z.ZodBoolean>;
            sms: z.ZodDefault<z.ZodBoolean>;
            push: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            push: boolean;
            email: boolean;
            sms: boolean;
        }, {
            push?: boolean | undefined;
            email?: boolean | undefined;
            sms?: boolean | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        language: string;
        timezone: string;
        notifications: {
            push: boolean;
            email: boolean;
            sms: boolean;
        };
    }, {
        notifications: {
            push?: boolean | undefined;
            email?: boolean | undefined;
            sms?: boolean | undefined;
        };
        language?: string | undefined;
        timezone?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    isActive: boolean;
    siteIds: string[];
    mfaEnabled: boolean;
    lastLoginAt?: string | undefined;
    phoneNumber?: string | undefined;
    employeeId?: string | undefined;
    department?: string | undefined;
    supervisor?: string | undefined;
    preferences?: {
        language: string;
        timezone: string;
        notifications: {
            push: boolean;
            email: boolean;
            sms: boolean;
        };
    } | undefined;
}, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    isActive: boolean;
    siteIds: string[];
    mfaEnabled: boolean;
    lastLoginAt?: string | undefined;
    phoneNumber?: string | undefined;
    employeeId?: string | undefined;
    department?: string | undefined;
    supervisor?: string | undefined;
    preferences?: {
        notifications: {
            push?: boolean | undefined;
            email?: boolean | undefined;
            sms?: boolean | undefined;
        };
        language?: string | undefined;
        timezone?: string | undefined;
    } | undefined;
}>;
export declare const TenantSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    name: z.ZodString;
    domain: z.ZodString;
    isActive: z.ZodBoolean;
    settings: z.ZodObject<{
        features: z.ZodObject<{
            aiAssisted: z.ZodDefault<z.ZodBoolean>;
            workflowApprovals: z.ZodDefault<z.ZodBoolean>;
            advancedReporting: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            aiAssisted: boolean;
            workflowApprovals: boolean;
            advancedReporting: boolean;
        }, {
            aiAssisted?: boolean | undefined;
            workflowApprovals?: boolean | undefined;
            advancedReporting?: boolean | undefined;
        }>;
        security: z.ZodObject<{
            passwordPolicy: z.ZodObject<{
                minLength: z.ZodDefault<z.ZodNumber>;
                requireUppercase: z.ZodDefault<z.ZodBoolean>;
                requireLowercase: z.ZodDefault<z.ZodBoolean>;
                requireNumbers: z.ZodDefault<z.ZodBoolean>;
                requireSymbols: z.ZodDefault<z.ZodBoolean>;
            }, "strip", z.ZodTypeAny, {
                minLength: number;
                requireUppercase: boolean;
                requireLowercase: boolean;
                requireNumbers: boolean;
                requireSymbols: boolean;
            }, {
                minLength?: number | undefined;
                requireUppercase?: boolean | undefined;
                requireLowercase?: boolean | undefined;
                requireNumbers?: boolean | undefined;
                requireSymbols?: boolean | undefined;
            }>;
            sessionTimeout: z.ZodDefault<z.ZodNumber>;
            mfaRequired: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            passwordPolicy: {
                minLength: number;
                requireUppercase: boolean;
                requireLowercase: boolean;
                requireNumbers: boolean;
                requireSymbols: boolean;
            };
            sessionTimeout: number;
            mfaRequired: boolean;
        }, {
            passwordPolicy: {
                minLength?: number | undefined;
                requireUppercase?: boolean | undefined;
                requireLowercase?: boolean | undefined;
                requireNumbers?: boolean | undefined;
                requireSymbols?: boolean | undefined;
            };
            sessionTimeout?: number | undefined;
            mfaRequired?: boolean | undefined;
        }>;
        compliance: z.ZodObject<{
            standards: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
            retentionPeriod: z.ZodDefault<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            standards: string[];
            retentionPeriod: number;
        }, {
            standards?: string[] | undefined;
            retentionPeriod?: number | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        security: {
            passwordPolicy: {
                minLength: number;
                requireUppercase: boolean;
                requireLowercase: boolean;
                requireNumbers: boolean;
                requireSymbols: boolean;
            };
            sessionTimeout: number;
            mfaRequired: boolean;
        };
        features: {
            aiAssisted: boolean;
            workflowApprovals: boolean;
            advancedReporting: boolean;
        };
        compliance: {
            standards: string[];
            retentionPeriod: number;
        };
    }, {
        security: {
            passwordPolicy: {
                minLength?: number | undefined;
                requireUppercase?: boolean | undefined;
                requireLowercase?: boolean | undefined;
                requireNumbers?: boolean | undefined;
                requireSymbols?: boolean | undefined;
            };
            sessionTimeout?: number | undefined;
            mfaRequired?: boolean | undefined;
        };
        features: {
            aiAssisted?: boolean | undefined;
            workflowApprovals?: boolean | undefined;
            advancedReporting?: boolean | undefined;
        };
        compliance: {
            standards?: string[] | undefined;
            retentionPeriod?: number | undefined;
        };
    }>;
    billingInfo: z.ZodOptional<z.ZodObject<{
        plan: z.ZodEnum<["BASIC", "PROFESSIONAL", "ENTERPRISE"]>;
        maxUsers: z.ZodNumber;
        maxSites: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        plan: "BASIC" | "PROFESSIONAL" | "ENTERPRISE";
        maxUsers: number;
        maxSites: number;
    }, {
        plan: "BASIC" | "PROFESSIONAL" | "ENTERPRISE";
        maxUsers: number;
        maxSites: number;
    }>>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    isActive: boolean;
    domain: string;
    settings: {
        security: {
            passwordPolicy: {
                minLength: number;
                requireUppercase: boolean;
                requireLowercase: boolean;
                requireNumbers: boolean;
                requireSymbols: boolean;
            };
            sessionTimeout: number;
            mfaRequired: boolean;
        };
        features: {
            aiAssisted: boolean;
            workflowApprovals: boolean;
            advancedReporting: boolean;
        };
        compliance: {
            standards: string[];
            retentionPeriod: number;
        };
    };
    billingInfo?: {
        plan: "BASIC" | "PROFESSIONAL" | "ENTERPRISE";
        maxUsers: number;
        maxSites: number;
    } | undefined;
}, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    isActive: boolean;
    domain: string;
    settings: {
        security: {
            passwordPolicy: {
                minLength?: number | undefined;
                requireUppercase?: boolean | undefined;
                requireLowercase?: boolean | undefined;
                requireNumbers?: boolean | undefined;
                requireSymbols?: boolean | undefined;
            };
            sessionTimeout?: number | undefined;
            mfaRequired?: boolean | undefined;
        };
        features: {
            aiAssisted?: boolean | undefined;
            workflowApprovals?: boolean | undefined;
            advancedReporting?: boolean | undefined;
        };
        compliance: {
            standards?: string[] | undefined;
            retentionPeriod?: number | undefined;
        };
    };
    billingInfo?: {
        plan: "BASIC" | "PROFESSIONAL" | "ENTERPRISE";
        maxUsers: number;
        maxSites: number;
    } | undefined;
}>;
export declare const SiteSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    name: z.ZodString;
    code: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    address: z.ZodObject<{
        street: z.ZodString;
        city: z.ZodString;
        state: z.ZodString;
        zipCode: z.ZodString;
        country: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    }, {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    }>;
    timezone: z.ZodString;
    isActive: z.ZodBoolean;
    managerIds: z.ZodArray<z.ZodString, "many">;
    emergencyContacts: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        role: z.ZodString;
        phone: z.ZodString;
        email: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        email: string;
        role: string;
        phone: string;
    }, {
        name: string;
        email: string;
        role: string;
        phone: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    code: string;
    isActive: boolean;
    timezone: string;
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
    managerIds: string[];
    emergencyContacts: {
        name: string;
        email: string;
        role: string;
        phone: string;
    }[];
    description?: string | undefined;
}, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    code: string;
    isActive: boolean;
    timezone: string;
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
    managerIds: string[];
    emergencyContacts: {
        name: string;
        email: string;
        role: string;
        phone: string;
    }[];
    description?: string | undefined;
}>;
export type User = z.infer<typeof UserSchema>;
export type Tenant = z.infer<typeof TenantSchema>;
export type Site = z.infer<typeof SiteSchema>;
//# sourceMappingURL=user.d.ts.map