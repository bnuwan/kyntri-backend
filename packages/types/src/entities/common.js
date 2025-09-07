"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentSchema = exports.LocationSchema = exports.AttachmentSchema = exports.AuditLogSchema = exports.BaseEntitySchema = void 0;
const zod_1 = require("zod");
exports.BaseEntitySchema = zod_1.z.object({
    id: zod_1.z.string(),
    tenantId: zod_1.z.string(),
    createdAt: zod_1.z.string().datetime(),
    updatedAt: zod_1.z.string().datetime(),
    createdBy: zod_1.z.string(),
    updatedBy: zod_1.z.string(),
});
exports.AuditLogSchema = zod_1.z.object({
    entityType: zod_1.z.string(),
    entityId: zod_1.z.string(),
    action: zod_1.z.enum(['CREATE', 'UPDATE', 'DELETE']),
    changes: zod_1.z.record(zod_1.z.any()).optional(),
    userId: zod_1.z.string(),
    timestamp: zod_1.z.string().datetime(),
    correlationId: zod_1.z.string().optional(),
});
exports.AttachmentSchema = zod_1.z.object({
    id: zod_1.z.string(),
    filename: zod_1.z.string(),
    mimeType: zod_1.z.string(),
    size: zod_1.z.number(),
    s3Key: zod_1.z.string(),
    url: zod_1.z.string().optional(),
});
exports.LocationSchema = zod_1.z.object({
    latitude: zod_1.z.number(),
    longitude: zod_1.z.number(),
    accuracy: zod_1.z.number().optional(),
    timestamp: zod_1.z.string().datetime().optional(),
});
exports.CommentSchema = zod_1.z.object({
    id: zod_1.z.string(),
    content: zod_1.z.string(),
    userId: zod_1.z.string(),
    userName: zod_1.z.string(),
    createdAt: zod_1.z.string().datetime(),
    attachments: zod_1.z.array(exports.AttachmentSchema).optional(),
});
//# sourceMappingURL=common.js.map