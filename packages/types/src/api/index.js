"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresignedUrlResponseSchema = exports.PresignedUrlRequestSchema = exports.InspectionQuerySchema = exports.UpdateInspectionResponseSchema = exports.CreateInspectionRunRequestSchema = exports.PermitQuerySchema = exports.UpdatePermitRequestSchema = exports.CreatePermitRequestSchema = exports.ActionQuerySchema = exports.UpdateActionRequestSchema = exports.CreateActionRequestSchema = exports.IncidentQuerySchema = exports.UpdateIncidentRequestSchema = exports.CreateIncidentRequestSchema = exports.SearchQuerySchema = exports.DateRangeQuerySchema = exports.PaginationQuerySchema = exports.ApiErrorSchema = exports.ApiResponseSchema = void 0;
const zod_1 = require("zod");
// Common API types
exports.ApiResponseSchema = zod_1.z.object({
    success: zod_1.z.boolean(),
    data: zod_1.z.any().optional(),
    error: zod_1.z.object({
        code: zod_1.z.string(),
        message: zod_1.z.string(),
        details: zod_1.z.any().optional(),
    }).optional(),
    pagination: zod_1.z.object({
        page: zod_1.z.number(),
        limit: zod_1.z.number(),
        total: zod_1.z.number(),
        pages: zod_1.z.number(),
    }).optional(),
});
exports.ApiErrorSchema = zod_1.z.object({
    type: zod_1.z.string(),
    title: zod_1.z.string(),
    status: zod_1.z.number(),
    detail: zod_1.z.string(),
    instance: zod_1.z.string().optional(),
    traceId: zod_1.z.string().optional(),
    errors: zod_1.z.array(zod_1.z.object({
        field: zod_1.z.string(),
        message: zod_1.z.string(),
    })).optional(),
});
exports.PaginationQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().min(1).default(1),
    limit: zod_1.z.coerce.number().min(1).max(100).default(20),
    sortBy: zod_1.z.string().optional(),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('desc'),
});
exports.DateRangeQuerySchema = zod_1.z.object({
    from: zod_1.z.string().datetime().optional(),
    to: zod_1.z.string().datetime().optional(),
});
// Search and filter types
exports.SearchQuerySchema = zod_1.z.object({
    q: zod_1.z.string().optional(),
    filters: zod_1.z.record(zod_1.z.union([zod_1.z.string(), zod_1.z.array(zod_1.z.string())])).optional(),
}).merge(exports.PaginationQuerySchema);
// Incident API types
exports.CreateIncidentRequestSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(200),
    description: zod_1.z.string().min(1),
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    severity: zod_1.z.number().min(1).max(5),
    occurredAt: zod_1.z.string().datetime(),
    discoveredAt: zod_1.z.string().datetime().optional(),
    location: zod_1.z.object({
        latitude: zod_1.z.number(),
        longitude: zod_1.z.number(),
        accuracy: zod_1.z.number().optional(),
    }).optional(),
    attachmentIds: zod_1.z.array(zod_1.z.string()).default([]),
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.UpdateIncidentRequestSchema = exports.CreateIncidentRequestSchema.partial();
exports.IncidentQuerySchema = zod_1.z.object({
    siteId: zod_1.z.string().optional(),
    status: zod_1.z.string().optional(),
    severity: zod_1.z.coerce.number().min(1).max(5).optional(),
    assignedTo: zod_1.z.string().optional(),
    category: zod_1.z.string().optional(),
}).merge(exports.DateRangeQuerySchema).merge(exports.PaginationQuerySchema);
// Action API types
exports.CreateActionRequestSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(200),
    description: zod_1.z.string().min(1),
    type: zod_1.z.enum(['CORRECTIVE', 'PREVENTIVE', 'IMPROVEMENT']),
    priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
    assignedTo: zod_1.z.string(),
    dueDate: zod_1.z.string().datetime(),
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    sourceType: zod_1.z.enum(['INCIDENT', 'INSPECTION', 'AUDIT', 'OBSERVATION', 'MANUAL']),
    sourceId: zod_1.z.string().optional(),
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.UpdateActionRequestSchema = exports.CreateActionRequestSchema.partial();
exports.ActionQuerySchema = zod_1.z.object({
    siteId: zod_1.z.string().optional(),
    status: zod_1.z.string().optional(),
    type: zod_1.z.string().optional(),
    priority: zod_1.z.string().optional(),
    assignedTo: zod_1.z.string().optional(),
    overdue: zod_1.z.coerce.boolean().optional(),
}).merge(exports.DateRangeQuerySchema).merge(exports.PaginationQuerySchema);
// Permit API types
exports.CreatePermitRequestSchema = zod_1.z.object({
    type: zod_1.z.enum(['HOT_WORK', 'CONFINED_SPACE', 'WORK_AT_HEIGHT', 'ELECTRICAL', 'EXCAVATION', 'LIFTING', 'RADIATION']),
    title: zod_1.z.string().min(1).max(200),
    description: zod_1.z.string().min(1),
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    workArea: zod_1.z.string(),
    startDate: zod_1.z.string().datetime(),
    endDate: zod_1.z.string().datetime(),
    workDescription: zod_1.z.string(),
    permitHolderIds: zod_1.z.array(zod_1.z.string()).min(1),
    equipmentRequired: zod_1.z.array(zod_1.z.string()).default([]),
    contractorCompany: zod_1.z.string().optional(),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.UpdatePermitRequestSchema = exports.CreatePermitRequestSchema.partial();
exports.PermitQuerySchema = zod_1.z.object({
    siteId: zod_1.z.string().optional(),
    type: zod_1.z.string().optional(),
    status: zod_1.z.string().optional(),
    permitHolder: zod_1.z.string().optional(),
    active: zod_1.z.coerce.boolean().optional(),
}).merge(exports.DateRangeQuerySchema).merge(exports.PaginationQuerySchema);
// Inspection API types
exports.CreateInspectionRunRequestSchema = zod_1.z.object({
    templateId: zod_1.z.string(),
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    scheduledDate: zod_1.z.string().datetime().optional(),
    inspectorIds: zod_1.z.array(zod_1.z.string()).min(1),
    area: zod_1.z.string().optional(),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.UpdateInspectionResponseSchema = zod_1.z.object({
    responses: zod_1.z.array(zod_1.z.object({
        questionId: zod_1.z.string(),
        sectionId: zod_1.z.string(),
        answer: zod_1.z.union([
            zod_1.z.string(),
            zod_1.z.number(),
            zod_1.z.boolean(),
            zod_1.z.array(zod_1.z.string()),
        ]).optional(),
        notes: zod_1.z.string().optional(),
        attachmentIds: zod_1.z.array(zod_1.z.string()).default([]),
    })),
});
exports.InspectionQuerySchema = zod_1.z.object({
    templateId: zod_1.z.string().optional(),
    siteId: zod_1.z.string().optional(),
    status: zod_1.z.string().optional(),
    assignedTo: zod_1.z.string().optional(),
    overdue: zod_1.z.coerce.boolean().optional(),
}).merge(exports.DateRangeQuerySchema).merge(exports.PaginationQuerySchema);
// File upload types
exports.PresignedUrlRequestSchema = zod_1.z.object({
    filename: zod_1.z.string(),
    contentType: zod_1.z.string(),
    size: zod_1.z.number(),
    entityType: zod_1.z.string().optional(),
    entityId: zod_1.z.string().optional(),
});
exports.PresignedUrlResponseSchema = zod_1.z.object({
    uploadUrl: zod_1.z.string(),
    downloadUrl: zod_1.z.string(),
    key: zod_1.z.string(),
    attachmentId: zod_1.z.string(),
});
//# sourceMappingURL=index.js.map