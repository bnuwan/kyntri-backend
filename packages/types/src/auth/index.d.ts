import { z } from 'zod';
import { UserRole } from '../enums';
export declare const JWTPayloadSchema: z.ZodObject<{
    sub: z.ZodString;
    email: z.ZodString;
    'custom:tenantId': z.ZodString;
    'custom:role': z.ZodNativeEnum<typeof UserRole>;
    'custom:siteIds': z.ZodOptional<z.ZodString>;
    iat: z.ZodNumber;
    exp: z.ZodNumber;
    aud: z.ZodString;
    iss: z.ZodString;
    token_use: z.ZodEnum<["access", "id"]>;
}, "strip", z.ZodTypeAny, {
    email: string;
    sub: string;
    'custom:tenantId': string;
    'custom:role': UserRole;
    iat: number;
    exp: number;
    aud: string;
    iss: string;
    token_use: "id" | "access";
    'custom:siteIds'?: string | undefined;
}, {
    email: string;
    sub: string;
    'custom:tenantId': string;
    'custom:role': UserRole;
    iat: number;
    exp: number;
    aud: string;
    iss: string;
    token_use: "id" | "access";
    'custom:siteIds'?: string | undefined;
}>;
export declare const AuthContextSchema: z.ZodObject<{
    userId: z.ZodString;
    email: z.ZodString;
    tenantId: z.ZodString;
    role: z.ZodNativeEnum<typeof UserRole>;
    siteIds: z.ZodArray<z.ZodString, "many">;
    isAuthenticated: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    userId: string;
    tenantId: string;
    email: string;
    role: UserRole;
    siteIds: string[];
    isAuthenticated: boolean;
}, {
    userId: string;
    tenantId: string;
    email: string;
    role: UserRole;
    siteIds: string[];
    isAuthenticated: boolean;
}>;
export declare const LoginRequestSchema: z.ZodObject<{
    username: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    password: string;
    username: string;
}, {
    password: string;
    username: string;
}>;
export declare const LoginResponseSchema: z.ZodObject<{
    accessToken: z.ZodString;
    refreshToken: z.ZodString;
    idToken: z.ZodString;
    expiresIn: z.ZodNumber;
    user: z.ZodObject<{
        id: z.ZodString;
        email: z.ZodString;
        firstName: z.ZodString;
        lastName: z.ZodString;
        role: z.ZodNativeEnum<typeof UserRole>;
        tenantId: z.ZodString;
        siteIds: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        tenantId: string;
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: UserRole;
        siteIds: string[];
    }, {
        tenantId: string;
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: UserRole;
        siteIds: string[];
    }>;
}, "strip", z.ZodTypeAny, {
    accessToken: string;
    refreshToken: string;
    idToken: string;
    expiresIn: number;
    user: {
        tenantId: string;
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: UserRole;
        siteIds: string[];
    };
}, {
    accessToken: string;
    refreshToken: string;
    idToken: string;
    expiresIn: number;
    user: {
        tenantId: string;
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: UserRole;
        siteIds: string[];
    };
}>;
export declare const RefreshTokenRequestSchema: z.ZodObject<{
    refreshToken: z.ZodString;
}, "strip", z.ZodTypeAny, {
    refreshToken: string;
}, {
    refreshToken: string;
}>;
export declare const ChangePasswordRequestSchema: z.ZodObject<{
    currentPassword: z.ZodString;
    newPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    currentPassword: string;
    newPassword: string;
}, {
    currentPassword: string;
    newPassword: string;
}>;
export declare const ForgotPasswordRequestSchema: z.ZodObject<{
    username: z.ZodString;
}, "strip", z.ZodTypeAny, {
    username: string;
}, {
    username: string;
}>;
export declare const ResetPasswordRequestSchema: z.ZodObject<{
    username: z.ZodString;
    confirmationCode: z.ZodString;
    newPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    username: string;
    newPassword: string;
    confirmationCode: string;
}, {
    username: string;
    newPassword: string;
    confirmationCode: string;
}>;
export declare const VerifyMFARequestSchema: z.ZodObject<{
    session: z.ZodString;
    challengeName: z.ZodString;
    challengeResponse: z.ZodString;
}, "strip", z.ZodTypeAny, {
    session: string;
    challengeName: string;
    challengeResponse: string;
}, {
    session: string;
    challengeName: string;
    challengeResponse: string;
}>;
export declare const PermissionSchema: z.ZodObject<{
    resource: z.ZodString;
    action: z.ZodEnum<["create", "read", "update", "delete", "approve", "assign"]>;
    scope: z.ZodOptional<z.ZodEnum<["own", "site", "tenant", "all"]>>;
    conditions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    action: "create" | "read" | "update" | "delete" | "approve" | "assign";
    resource: string;
    conditions?: Record<string, any> | undefined;
    scope?: "own" | "site" | "tenant" | "all" | undefined;
}, {
    action: "create" | "read" | "update" | "delete" | "approve" | "assign";
    resource: string;
    conditions?: Record<string, any> | undefined;
    scope?: "own" | "site" | "tenant" | "all" | undefined;
}>;
export declare const RolePermissionsSchema: z.ZodObject<{
    role: z.ZodNativeEnum<typeof UserRole>;
    permissions: z.ZodArray<z.ZodObject<{
        resource: z.ZodString;
        action: z.ZodEnum<["create", "read", "update", "delete", "approve", "assign"]>;
        scope: z.ZodOptional<z.ZodEnum<["own", "site", "tenant", "all"]>>;
        conditions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strip", z.ZodTypeAny, {
        action: "create" | "read" | "update" | "delete" | "approve" | "assign";
        resource: string;
        conditions?: Record<string, any> | undefined;
        scope?: "own" | "site" | "tenant" | "all" | undefined;
    }, {
        action: "create" | "read" | "update" | "delete" | "approve" | "assign";
        resource: string;
        conditions?: Record<string, any> | undefined;
        scope?: "own" | "site" | "tenant" | "all" | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    role: UserRole;
    permissions: {
        action: "create" | "read" | "update" | "delete" | "approve" | "assign";
        resource: string;
        conditions?: Record<string, any> | undefined;
        scope?: "own" | "site" | "tenant" | "all" | undefined;
    }[];
}, {
    role: UserRole;
    permissions: {
        action: "create" | "read" | "update" | "delete" | "approve" | "assign";
        resource: string;
        conditions?: Record<string, any> | undefined;
        scope?: "own" | "site" | "tenant" | "all" | undefined;
    }[];
}>;
export declare const DEFAULT_ROLE_PERMISSIONS: Array<z.infer<typeof RolePermissionsSchema>>;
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
//# sourceMappingURL=index.d.ts.map