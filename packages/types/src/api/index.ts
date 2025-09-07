import { z } from 'zod';

// Common API types
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.any().optional(),
  }).optional(),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    pages: z.number(),
  }).optional(),
});

export const ApiErrorSchema = z.object({
  type: z.string(),
  title: z.string(),
  status: z.number(),
  detail: z.string(),
  instance: z.string().optional(),
  traceId: z.string().optional(),
  errors: z.array(z.object({
    field: z.string(),
    message: z.string(),
  })).optional(),
});

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const DateRangeQuerySchema = z.object({
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});

// Search and filter types
export const SearchQuerySchema = z.object({
  q: z.string().optional(),
  filters: z.record(z.union([z.string(), z.array(z.string())])).optional(),
}).merge(PaginationQuerySchema);

// Incident API types
export const CreateIncidentRequestSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1),
  siteId: z.string(),
  assetId: z.string().optional(),
  severity: z.number().min(1).max(5),
  occurredAt: z.string().datetime(),
  discoveredAt: z.string().datetime().optional(),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
    accuracy: z.number().optional(),
  }).optional(),
  attachmentIds: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  customFields: z.record(z.any()).default({}),
});

export const UpdateIncidentRequestSchema = CreateIncidentRequestSchema.partial();

export const IncidentQuerySchema = z.object({
  siteId: z.string().optional(),
  status: z.string().optional(),
  severity: z.coerce.number().min(1).max(5).optional(),
  assignedTo: z.string().optional(),
  category: z.string().optional(),
}).merge(DateRangeQuerySchema).merge(PaginationQuerySchema);

// Action API types
export const CreateActionRequestSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1),
  type: z.enum(['CORRECTIVE', 'PREVENTIVE', 'IMPROVEMENT']),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  assignedTo: z.string(),
  dueDate: z.string().datetime(),
  siteId: z.string(),
  assetId: z.string().optional(),
  sourceType: z.enum(['INCIDENT', 'INSPECTION', 'AUDIT', 'OBSERVATION', 'MANUAL']),
  sourceId: z.string().optional(),
  tags: z.array(z.string()).default([]),
  customFields: z.record(z.any()).default({}),
});

export const UpdateActionRequestSchema = CreateActionRequestSchema.partial();

export const ActionQuerySchema = z.object({
  siteId: z.string().optional(),
  status: z.string().optional(),
  type: z.string().optional(),
  priority: z.string().optional(),
  assignedTo: z.string().optional(),
  overdue: z.coerce.boolean().optional(),
}).merge(DateRangeQuerySchema).merge(PaginationQuerySchema);

// Permit API types
export const CreatePermitRequestSchema = z.object({
  type: z.enum(['HOT_WORK', 'CONFINED_SPACE', 'WORK_AT_HEIGHT', 'ELECTRICAL', 'EXCAVATION', 'LIFTING', 'RADIATION']),
  title: z.string().min(1).max(200),
  description: z.string().min(1),
  siteId: z.string(),
  assetId: z.string().optional(),
  workArea: z.string(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  workDescription: z.string(),
  permitHolderIds: z.array(z.string()).min(1),
  equipmentRequired: z.array(z.string()).default([]),
  contractorCompany: z.string().optional(),
  customFields: z.record(z.any()).default({}),
});

export const UpdatePermitRequestSchema = CreatePermitRequestSchema.partial();

export const PermitQuerySchema = z.object({
  siteId: z.string().optional(),
  type: z.string().optional(),
  status: z.string().optional(),
  permitHolder: z.string().optional(),
  active: z.coerce.boolean().optional(),
}).merge(DateRangeQuerySchema).merge(PaginationQuerySchema);

// Inspection API types
export const CreateInspectionRunRequestSchema = z.object({
  templateId: z.string(),
  siteId: z.string(),
  assetId: z.string().optional(),
  scheduledDate: z.string().datetime().optional(),
  inspectorIds: z.array(z.string()).min(1),
  area: z.string().optional(),
  customFields: z.record(z.any()).default({}),
});

export const UpdateInspectionResponseSchema = z.object({
  responses: z.array(z.object({
    questionId: z.string(),
    sectionId: z.string(),
    answer: z.union([
      z.string(),
      z.number(),
      z.boolean(),
      z.array(z.string()),
    ]).optional(),
    notes: z.string().optional(),
    attachmentIds: z.array(z.string()).default([]),
  })),
});

export const InspectionQuerySchema = z.object({
  templateId: z.string().optional(),
  siteId: z.string().optional(),
  status: z.string().optional(),
  assignedTo: z.string().optional(),
  overdue: z.coerce.boolean().optional(),
}).merge(DateRangeQuerySchema).merge(PaginationQuerySchema);

// File upload types
export const PresignedUrlRequestSchema = z.object({
  filename: z.string(),
  contentType: z.string(),
  size: z.number(),
  entityType: z.string().optional(),
  entityId: z.string().optional(),
});

export const PresignedUrlResponseSchema = z.object({
  uploadUrl: z.string(),
  downloadUrl: z.string(),
  key: z.string(),
  attachmentId: z.string(),
});

// Export types
export type ApiResponse<T = any> = z.infer<typeof ApiResponseSchema> & { data?: T };
export type ApiError = z.infer<typeof ApiErrorSchema>;
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;
export type DateRangeQuery = z.infer<typeof DateRangeQuerySchema>;
export type SearchQuery = z.infer<typeof SearchQuerySchema>;

export type CreateIncidentRequest = z.infer<typeof CreateIncidentRequestSchema>;
export type UpdateIncidentRequest = z.infer<typeof UpdateIncidentRequestSchema>;
export type IncidentQuery = z.infer<typeof IncidentQuerySchema>;

export type CreateActionRequest = z.infer<typeof CreateActionRequestSchema>;
export type UpdateActionRequest = z.infer<typeof UpdateActionRequestSchema>;
export type ActionQuery = z.infer<typeof ActionQuerySchema>;

export type CreatePermitRequest = z.infer<typeof CreatePermitRequestSchema>;
export type UpdatePermitRequest = z.infer<typeof UpdatePermitRequestSchema>;
export type PermitQuery = z.infer<typeof PermitQuerySchema>;

export type CreateInspectionRunRequest = z.infer<typeof CreateInspectionRunRequestSchema>;
export type UpdateInspectionResponse = z.infer<typeof UpdateInspectionResponseSchema>;
export type InspectionQuery = z.infer<typeof InspectionQuerySchema>;

export type PresignedUrlRequest = z.infer<typeof PresignedUrlRequestSchema>;
export type PresignedUrlResponse = z.infer<typeof PresignedUrlResponseSchema>;