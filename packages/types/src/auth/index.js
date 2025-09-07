"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_ROLE_PERMISSIONS = exports.RolePermissionsSchema = exports.PermissionSchema = exports.VerifyMFARequestSchema = exports.ResetPasswordRequestSchema = exports.ForgotPasswordRequestSchema = exports.ChangePasswordRequestSchema = exports.RefreshTokenRequestSchema = exports.LoginResponseSchema = exports.LoginRequestSchema = exports.AuthContextSchema = exports.JWTPayloadSchema = void 0;
const zod_1 = require("zod");
const enums_1 = require("../enums");
exports.JWTPayloadSchema = zod_1.z.object({
    sub: zod_1.z.string(),
    email: zod_1.z.string().email(),
    'custom:tenantId': zod_1.z.string(),
    'custom:role': zod_1.z.nativeEnum(enums_1.UserRole),
    'custom:siteIds': zod_1.z.string().optional(),
    iat: zod_1.z.number(),
    exp: zod_1.z.number(),
    aud: zod_1.z.string(),
    iss: zod_1.z.string(),
    token_use: zod_1.z.enum(['access', 'id']),
});
exports.AuthContextSchema = zod_1.z.object({
    userId: zod_1.z.string(),
    email: zod_1.z.string(),
    tenantId: zod_1.z.string(),
    role: zod_1.z.nativeEnum(enums_1.UserRole),
    siteIds: zod_1.z.array(zod_1.z.string()),
    isAuthenticated: zod_1.z.boolean(),
});
exports.LoginRequestSchema = zod_1.z.object({
    username: zod_1.z.string(),
    password: zod_1.z.string(),
});
exports.LoginResponseSchema = zod_1.z.object({
    accessToken: zod_1.z.string(),
    refreshToken: zod_1.z.string(),
    idToken: zod_1.z.string(),
    expiresIn: zod_1.z.number(),
    user: zod_1.z.object({
        id: zod_1.z.string(),
        email: zod_1.z.string(),
        firstName: zod_1.z.string(),
        lastName: zod_1.z.string(),
        role: zod_1.z.nativeEnum(enums_1.UserRole),
        tenantId: zod_1.z.string(),
        siteIds: zod_1.z.array(zod_1.z.string()),
    }),
});
exports.RefreshTokenRequestSchema = zod_1.z.object({
    refreshToken: zod_1.z.string(),
});
exports.ChangePasswordRequestSchema = zod_1.z.object({
    currentPassword: zod_1.z.string(),
    newPassword: zod_1.z.string(),
});
exports.ForgotPasswordRequestSchema = zod_1.z.object({
    username: zod_1.z.string(),
});
exports.ResetPasswordRequestSchema = zod_1.z.object({
    username: zod_1.z.string(),
    confirmationCode: zod_1.z.string(),
    newPassword: zod_1.z.string(),
});
exports.VerifyMFARequestSchema = zod_1.z.object({
    session: zod_1.z.string(),
    challengeName: zod_1.z.string(),
    challengeResponse: zod_1.z.string(),
});
// Permission schemas for RBAC
exports.PermissionSchema = zod_1.z.object({
    resource: zod_1.z.string(),
    action: zod_1.z.enum(['create', 'read', 'update', 'delete', 'approve', 'assign']),
    scope: zod_1.z.enum(['own', 'site', 'tenant', 'all']).optional(),
    conditions: zod_1.z.record(zod_1.z.any()).optional(),
});
exports.RolePermissionsSchema = zod_1.z.object({
    role: zod_1.z.nativeEnum(enums_1.UserRole),
    permissions: zod_1.z.array(exports.PermissionSchema),
});
// Default role permissions
exports.DEFAULT_ROLE_PERMISSIONS = [
    {
        role: enums_1.UserRole.ORG_ADMIN,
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
        role: enums_1.UserRole.HSE_MANAGER,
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
        role: enums_1.UserRole.SITE_SUPERVISOR,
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
        role: enums_1.UserRole.WORKER,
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
        role: enums_1.UserRole.CONTRACTOR,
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
        role: enums_1.UserRole.AUDITOR,
        permissions: [
            { resource: '*', action: 'read', scope: 'tenant' },
        ],
    },
];
//# sourceMappingURL=index.js.map