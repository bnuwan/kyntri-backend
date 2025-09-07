"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestigationSchema = exports.IncidentEventSchema = exports.IncidentSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
const enums_1 = require("../enums");
exports.IncidentSchema = common_1.BaseEntitySchema.extend({
    title: zod_1.z.string(),
    description: zod_1.z.string(),
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    location: common_1.LocationSchema.optional(),
    severity: zod_1.z.nativeEnum(enums_1.IncidentSeverity),
    status: zod_1.z.nativeEnum(enums_1.IncidentStatus),
    reportedBy: zod_1.z.string(),
    reportedAt: zod_1.z.string().datetime(),
    occurredAt: zod_1.z.string().datetime(),
    discoveredAt: zod_1.z.string().datetime().optional(),
    assignedTo: zod_1.z.string().optional(),
    category: zod_1.z.nativeEnum(enums_1.HazardCategory).optional(),
    subcategory: zod_1.z.string().optional(),
    potentialSeverity: zod_1.z.nativeEnum(enums_1.IncidentSeverity).optional(),
    // People involved
    injured: zod_1.z.array(zod_1.z.object({
        personId: zod_1.z.string().optional(),
        name: zod_1.z.string(),
        role: zod_1.z.string(),
        injuryType: zod_1.z.string(),
        bodyPart: zod_1.z.string(),
        treatmentRequired: zod_1.z.boolean(),
        hospitalizedDays: zod_1.z.number().optional(),
    })).default([]),
    witnesses: zod_1.z.array(zod_1.z.object({
        personId: zod_1.z.string().optional(),
        name: zod_1.z.string(),
        contactInfo: zod_1.z.string(),
        statement: zod_1.z.string().optional(),
    })).default([]),
    // Investigation
    investigationStartedAt: zod_1.z.string().datetime().optional(),
    investigationCompletedAt: zod_1.z.string().datetime().optional(),
    rootCause: zod_1.z.string().optional(),
    contributingFactors: zod_1.z.array(zod_1.z.string()).default([]),
    // Regulatory
    reportableToAuthorities: zod_1.z.boolean().default(false),
    authoritiesNotifiedAt: zod_1.z.string().datetime().optional(),
    regulatoryReference: zod_1.z.string().optional(),
    // Attachments and comments
    attachments: zod_1.z.array(common_1.AttachmentSchema).default([]),
    comments: zod_1.z.array(common_1.CommentSchema).default([]),
    // Metadata
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.IncidentEventSchema = zod_1.z.object({
    id: zod_1.z.string(),
    incidentId: zod_1.z.string(),
    type: zod_1.z.enum(['STATUS_CHANGE', 'ASSIGNMENT', 'COMMENT', 'ATTACHMENT', 'INVESTIGATION_UPDATE']),
    data: zod_1.z.record(zod_1.z.any()),
    userId: zod_1.z.string(),
    userName: zod_1.z.string(),
    timestamp: zod_1.z.string().datetime(),
});
exports.InvestigationSchema = common_1.BaseEntitySchema.extend({
    incidentId: zod_1.z.string(),
    methodology: zod_1.z.enum(['5_WHY', 'FISHBONE', 'FAULT_TREE', 'TIMELINE', 'CUSTOM']),
    leadInvestigatorId: zod_1.z.string(),
    teamMemberIds: zod_1.z.array(zod_1.z.string()).default([]),
    startedAt: zod_1.z.string().datetime(),
    completedAt: zod_1.z.string().datetime().optional(),
    steps: zod_1.z.array(zod_1.z.object({
        stepNumber: zod_1.z.number(),
        title: zod_1.z.string(),
        description: zod_1.z.string(),
        findings: zod_1.z.string().optional(),
        evidence: zod_1.z.array(common_1.AttachmentSchema).default([]),
        completedAt: zod_1.z.string().datetime().optional(),
    })).default([]),
    rootCauseAnalysis: zod_1.z.object({
        immediateActions: zod_1.z.array(zod_1.z.string()).default([]),
        rootCauses: zod_1.z.array(zod_1.z.string()).default([]),
        contributingFactors: zod_1.z.array(zod_1.z.string()).default([]),
        lessonsLearned: zod_1.z.string().optional(),
    }).optional(),
    recommendations: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        description: zod_1.z.string(),
        priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
        assignedTo: zod_1.z.string().optional(),
        dueDate: zod_1.z.string().datetime().optional(),
        implemented: zod_1.z.boolean().default(false),
    })).default([]),
});
//# sourceMappingURL=incident.js.map