import { z } from 'zod';
import { UserRole } from '../enums';

export const JWTPayloadSchema = z.object({
  sub: z.string(), // user ID
  email: z.string().email(),
  'custom:tenantId': z.string(),
  'custom:role': z.nativeEnum(UserRole),
  'custom:siteIds': z.string().optional(), // comma-separated site IDs
  iat: z.number(),
  exp: z.number(),
  aud: z.string(),
  iss: z.string(),
  token_use: z.enum(['access', 'id']),
});

export const AuthContextSchema = z.object({
  userId: z.string(),
  email: z.string(),
  tenantId: z.string(),
  role: z.nativeEnum(UserRole),
  siteIds: z.array(z.string()),
  isAuthenticated: z.boolean(),
});

export const LoginRequestSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export const LoginResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  idToken: z.string(),
  expiresIn: z.number(),
  user: z.object({
    id: z.string(),
    email: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    role: z.nativeEnum(UserRole),
    tenantId: z.string(),
    siteIds: z.array(z.string()),
  }),
});

export const RefreshTokenRequestSchema = z.object({
  refreshToken: z.string(),
});

export const ChangePasswordRequestSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string(),
});

export const ForgotPasswordRequestSchema = z.object({
  username: z.string(),
});

export const ResetPasswordRequestSchema = z.object({
  username: z.string(),
  confirmationCode: z.string(),
  newPassword: z.string(),
});

export const VerifyMFARequestSchema = z.object({
  session: z.string(),
  challengeName: z.string(),
  challengeResponse: z.string(),
});

// Permission schemas for RBAC
export const PermissionSchema = z.object({
  resource: z.string(), // e.g., 'incidents', 'permits', 'actions'
  action: z.enum(['create', 'read', 'update', 'delete', 'approve', 'assign']),
  scope: z.enum(['own', 'site', 'tenant', 'all']).optional(),
  conditions: z.record(z.any()).optional(),
});

export const RolePermissionsSchema = z.object({
  role: z.nativeEnum(UserRole),
  permissions: z.array(PermissionSchema),
});

// Default role permissions
export const DEFAULT_ROLE_PERMISSIONS: Array<z.infer<typeof RolePermissionsSchema>> = [
  {
    role: UserRole.ORG_ADMIN,
    permissions: [
      { resource: '*', action: 'create', scope: 'tenant' },
      { resource: '*', action: 'read', scope: 'tenant' },
      { resource: '*', action: 'update', scope: 'tenant' },
      { resource: '*', action: 'delete', scope: 'tenant' },
      { resource: '*', action: 'approve', scope: 'tenant' },
      { resource: '*', action: 'assign', scope: 'tenant' },
    ],
  },
  {
    role: UserRole.HSE_MANAGER,
    permissions: [
      { resource: 'incidents', action: 'create', scope: 'tenant' },
      { resource: 'incidents', action: 'read', scope: 'tenant' },
      { resource: 'incidents', action: 'update', scope: 'tenant' },
      { resource: 'incidents', action: 'approve', scope: 'tenant' },
      { resource: 'incidents', action: 'assign', scope: 'tenant' },
      { resource: 'actions', action: 'create', scope: 'tenant' },
      { resource: 'actions', action: 'read', scope: 'tenant' },
      { resource: 'actions', action: 'update', scope: 'tenant' },
      { resource: 'actions', action: 'approve', scope: 'tenant' },
      { resource: 'actions', action: 'assign', scope: 'tenant' },
      { resource: 'permits', action: 'read', scope: 'tenant' },
      { resource: 'permits', action: 'approve', scope: 'tenant' },
      { resource: 'inspections', action: 'create', scope: 'tenant' },
      { resource: 'inspections', action: 'read', scope: 'tenant' },
      { resource: 'inspections', action: 'assign', scope: 'tenant' },
    ],
  },
  {
    role: UserRole.SITE_SUPERVISOR,
    permissions: [
      { resource: 'incidents', action: 'create', scope: 'site' },
      { resource: 'incidents', action: 'read', scope: 'site' },
      { resource: 'incidents', action: 'update', scope: 'site' },
      { resource: 'actions', action: 'create', scope: 'site' },
      { resource: 'actions', action: 'read', scope: 'site' },
      { resource: 'actions', action: 'update', scope: 'site' },
      { resource: 'actions', action: 'assign', scope: 'site' },
      { resource: 'permits', action: 'create', scope: 'site' },
      { resource: 'permits', action: 'read', scope: 'site' },
      { resource: 'permits', action: 'update', scope: 'site' },
      { resource: 'permits', action: 'approve', scope: 'site' },
      { resource: 'inspections', action: 'create', scope: 'site' },
      { resource: 'inspections', action: 'read', scope: 'site' },
      { resource: 'inspections', action: 'update', scope: 'site' },
      { resource: 'inspections', action: 'assign', scope: 'site' },
    ],
  },
  {
    role: UserRole.WORKER,
    permissions: [
      { resource: 'incidents', action: 'create', scope: 'own' },
      { resource: 'incidents', action: 'read', scope: 'own' },
      { resource: 'actions', action: 'read', scope: 'own' },
      { resource: 'actions', action: 'update', scope: 'own', conditions: { assignedTo: 'self' } },
      { resource: 'permits', action: 'create', scope: 'site' },
      { resource: 'permits', action: 'read', scope: 'own' },
      { resource: 'inspections', action: 'read', scope: 'own' },
      { resource: 'inspections', action: 'update', scope: 'own', conditions: { assignedTo: 'self' } },
    ],
  },
  {
    role: UserRole.CONTRACTOR,
    permissions: [
      { resource: 'incidents', action: 'create', scope: 'own' },
      { resource: 'incidents', action: 'read', scope: 'own' },
      { resource: 'permits', action: 'create', scope: 'site' },
      { resource: 'permits', action: 'read', scope: 'own' },
      { resource: 'actions', action: 'read', scope: 'own' },
      { resource: 'actions', action: 'update', scope: 'own', conditions: { assignedTo: 'self' } },
    ],
  },
  {
    role: UserRole.AUDITOR,
    permissions: [
      { resource: '*', action: 'read', scope: 'tenant' },
    ],
  },
];

export type JWTPayload = z.infer<typeof JWTPayloadSchema>;
export type AuthContext = z.infer<typeof AuthContextSchema>;
export type LoginRequest = z.infer<typeof LoginRequestSchema>;
export type LoginResponse = z.infer<typeof LoginResponseSchema>;
export type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>;
export type ChangePasswordRequest = z.infer<typeof ChangePasswordRequestSchema>;
export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordRequestSchema>;
export type ResetPasswordRequest = z.infer<typeof ResetPasswordRequestSchema>;
export type VerifyMFARequest = z.infer<typeof VerifyMFARequestSchema>;
export type Permission = z.infer<typeof PermissionSchema>;
export type RolePermissions = z.infer<typeof RolePermissionsSchema>;