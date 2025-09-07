import { z } from 'zod';
export declare const BaseEntitySchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
}, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
}>;
export declare const AuditLogSchema: z.ZodObject<{
    entityType: z.ZodString;
    entityId: z.ZodString;
    action: z.ZodEnum<["CREATE", "UPDATE", "DELETE"]>;
    changes: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    userId: z.ZodString;
    timestamp: z.ZodString;
    correlationId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    userId: string;
    entityType: string;
    entityId: string;
    action: "CREATE" | "UPDATE" | "DELETE";
    timestamp: string;
    correlationId?: string | undefined;
    changes?: Record<string, any> | undefined;
}, {
    userId: string;
    entityType: string;
    entityId: string;
    action: "CREATE" | "UPDATE" | "DELETE";
    timestamp: string;
    correlationId?: string | undefined;
    changes?: Record<string, any> | undefined;
}>;
export declare const AttachmentSchema: z.ZodObject<{
    id: z.ZodString;
    filename: z.ZodString;
    mimeType: z.ZodString;
    size: z.ZodNumber;
    s3Key: z.ZodString;
    url: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    id: string;
    filename: string;
    mimeType: string;
    size: number;
    s3Key: string;
    url?: string | undefined;
}, {
    id: string;
    filename: string;
    mimeType: string;
    size: number;
    s3Key: string;
    url?: string | undefined;
}>;
export declare const LocationSchema: z.ZodObject<{
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    accuracy: z.ZodOptional<z.ZodNumber>;
    timestamp: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    latitude: number;
    longitude: number;
    timestamp?: string | undefined;
    accuracy?: number | undefined;
}, {
    latitude: number;
    longitude: number;
    timestamp?: string | undefined;
    accuracy?: number | undefined;
}>;
export declare const CommentSchema: z.ZodObject<{
    id: z.ZodString;
    content: z.ZodString;
    userId: z.ZodString;
    userName: z.ZodString;
    createdAt: z.ZodString;
    attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        filename: z.ZodString;
        mimeType: z.ZodString;
        size: z.ZodNumber;
        s3Key: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }, {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    userId: string;
    id: string;
    createdAt: string;
    content: string;
    userName: string;
    attachments?: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[] | undefined;
}, {
    userId: string;
    id: string;
    createdAt: string;
    content: string;
    userName: string;
    attachments?: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[] | undefined;
}>;
export type BaseEntity = z.infer<typeof BaseEntitySchema>;
export type AuditLog = z.infer<typeof AuditLogSchema>;
export type Attachment = z.infer<typeof AttachmentSchema>;
export type Location = z.infer<typeof LocationSchema>;
export type Comment = z.infer<typeof CommentSchema>;
//# sourceMappingURL=common.d.ts.map