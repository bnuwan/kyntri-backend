import { z } from 'zod';
import { BaseEntitySchema } from './common';
import { UserRole } from '../enums';

export const UserSchema = BaseEntitySchema.extend({
  email: z.string().email(),
  username: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  role: z.nativeEnum(UserRole),
  isActive: z.boolean(),
  lastLoginAt: z.string().datetime().optional(),
  siteIds: z.array(z.string()),
  phoneNumber: z.string().optional(),
  employeeId: z.string().optional(),
  department: z.string().optional(),
  supervisor: z.string().optional(),
  mfaEnabled: z.boolean(),
  preferences: z.object({
    language: z.string().default('en'),
    timezone: z.string().default('UTC'),
    notifications: z.object({
      email: z.boolean().default(true),
      sms: z.boolean().default(false),
      push: z.boolean().default(true),
    }),
  }).optional(),
});

export const TenantSchema = BaseEntitySchema.extend({
  name: z.string(),
  domain: z.string(),
  isActive: z.boolean(),
  settings: z.object({
    features: z.object({
      aiAssisted: z.boolean().default(true),
      workflowApprovals: z.boolean().default(true),
      advancedReporting: z.boolean().default(false),
    }),
    security: z.object({
      passwordPolicy: z.object({
        minLength: z.number().default(12),
        requireUppercase: z.boolean().default(true),
        requireLowercase: z.boolean().default(true),
        requireNumbers: z.boolean().default(true),
        requireSymbols: z.boolean().default(true),
      }),
      sessionTimeout: z.number().default(3600),
      mfaRequired: z.boolean().default(false),
    }),
    compliance: z.object({
      standards: z.array(z.string()).default(['ISO45001']),
      retentionPeriod: z.number().default(2555), // 7 years in days
    }),
  }),
  billingInfo: z.object({
    plan: z.enum(['BASIC', 'PROFESSIONAL', 'ENTERPRISE']),
    maxUsers: z.number(),
    maxSites: z.number(),
  }).optional(),
});

export const SiteSchema = BaseEntitySchema.extend({
  name: z.string(),
  code: z.string(),
  description: z.string().optional(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zipCode: z.string(),
    country: z.string(),
  }),
  timezone: z.string(),
  isActive: z.boolean(),
  managerIds: z.array(z.string()),
  emergencyContacts: z.array(z.object({
    name: z.string(),
    role: z.string(),
    phone: z.string(),
    email: z.string().email(),
  })),
});

export type User = z.infer<typeof UserSchema>;
export type Tenant = z.infer<typeof TenantSchema>;
export type Site = z.infer<typeof SiteSchema>;