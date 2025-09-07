import { z } from 'zod';

export const BaseEntitySchema = z.object({
  id: z.string(),
  tenantId: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  createdBy: z.string(),
  updatedBy: z.string(),
});

export const AuditLogSchema = z.object({
  entityType: z.string(),
  entityId: z.string(),
  action: z.enum(['CREATE', 'UPDATE', 'DELETE']),
  changes: z.record(z.any()).optional(),
  userId: z.string(),
  timestamp: z.string().datetime(),
  correlationId: z.string().optional(),
});

export const AttachmentSchema = z.object({
  id: z.string(),
  filename: z.string(),
  mimeType: z.string(),
  size: z.number(),
  s3Key: z.string(),
  url: z.string().optional(),
});

export const LocationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  accuracy: z.number().optional(),
  timestamp: z.string().datetime().optional(),
});

export const CommentSchema = z.object({
  id: z.string(),
  content: z.string(),
  userId: z.string(),
  userName: z.string(),
  createdAt: z.string().datetime(),
  attachments: z.array(AttachmentSchema).optional(),
});

export type BaseEntity = z.infer<typeof BaseEntitySchema>;
export type AuditLog = z.infer<typeof AuditLogSchema>;
export type Attachment = z.infer<typeof AttachmentSchema>;
export type Location = z.infer<typeof LocationSchema>;
export type Comment = z.infer<typeof CommentSchema>;