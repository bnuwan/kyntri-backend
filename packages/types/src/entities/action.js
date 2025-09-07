"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActionTemplateSchema = exports.ActionEventSchema = exports.ActionSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
const enums_1 = require("../enums");
exports.ActionSchema = common_1.BaseEntitySchema.extend({
    title: zod_1.z.string(),
    description: zod_1.z.string(),
    type: zod_1.z.nativeEnum(enums_1.ActionType),
    status: zod_1.z.nativeEnum(enums_1.ActionStatus),
    priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
    // Assignment
    assignedTo: zod_1.z.string(),
    assignedBy: zod_1.z.string(),
    assignedAt: zod_1.z.string().datetime(),
    // Dates
    dueDate: zod_1.z.string().datetime(),
    startedAt: zod_1.z.string().datetime().optional(),
    completedAt: zod_1.z.string().datetime().optional(),
    verifiedAt: zod_1.z.string().datetime().optional(),
    closedAt: zod_1.z.string().datetime().optional(),
    // Source
    sourceType: zod_1.z.enum(['INCIDENT', 'INSPECTION', 'AUDIT', 'OBSERVATION', 'MANUAL']),
    sourceId: zod_1.z.string().optional(),
    // Site and asset
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    // Verification
    verificationRequired: zod_1.z.boolean().default(true),
    verifiedBy: zod_1.z.string().optional(),
    verificationNotes: zod_1.z.string().optional(),
    verificationEvidence: zod_1.z.array(common_1.AttachmentSchema).default([]),
    // Effectiveness review
    effectivenessReviewRequired: zod_1.z.boolean().default(false),
    effectivenessReviewDate: zod_1.z.string().datetime().optional(),
    effectivenessReviewNotes: zod_1.z.string().optional(),
    // Recurrence
    isRecurring: zod_1.z.boolean().default(false),
    recurringPattern: zod_1.z.object({
        frequency: zod_1.z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']),
        interval: zod_1.z.number().default(1),
        endDate: zod_1.z.string().datetime().optional(),
    }).optional(),
    // Cost tracking
    estimatedCost: zod_1.z.number().optional(),
    actualCost: zod_1.z.number().optional(),
    currency: zod_1.z.string().default('USD'),
    // Progress tracking
    progressPercent: zod_1.z.number().min(0).max(100).default(0),
    milestones: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        title: zod_1.z.string(),
        description: zod_1.z.string().optional(),
        dueDate: zod_1.z.string().datetime(),
        completedAt: zod_1.z.string().datetime().optional(),
        completedBy: zod_1.z.string().optional(),
    })).default([]),
    // Communication
    attachments: zod_1.z.array(common_1.AttachmentSchema).default([]),
    comments: zod_1.z.array(common_1.CommentSchema).default([]),
    // Risk assessment
    riskReduction: zod_1.z.object({
        before: zod_1.z.number().min(1).max(5).optional(),
        after: zod_1.z.number().min(1).max(5).optional(),
        method: zod_1.z.string().optional(),
    }).optional(),
    // Compliance
    regulatoryRequirement: zod_1.z.string().optional(),
    standardReference: zod_1.z.string().optional(),
    // Metadata
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.ActionEventSchema = zod_1.z.object({
    id: zod_1.z.string(),
    actionId: zod_1.z.string(),
    type: zod_1.z.enum([
        'CREATED',
        'ASSIGNED',
        'STATUS_CHANGED',
        'PROGRESS_UPDATED',
        'COMMENT_ADDED',
        'ATTACHMENT_ADDED',
        'VERIFICATION_COMPLETED',
        'CLOSED',
    ]),
    data: zod_1.z.record(zod_1.z.any()),
    userId: zod_1.z.string(),
    userName: zod_1.z.string(),
    timestamp: zod_1.z.string().datetime(),
});
exports.ActionTemplateSchema = common_1.BaseEntitySchema.extend({
    title: zod_1.z.string(),
    description: zod_1.z.string(),
    type: zod_1.z.nativeEnum(enums_1.ActionType),
    priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
    estimatedDuration: zod_1.z.number().optional(),
    category: zod_1.z.string(),
    applicableHazards: zod_1.z.array(zod_1.z.string()).default([]),
    requiredResources: zod_1.z.array(zod_1.z.string()).default([]),
    checklist: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        item: zod_1.z.string(),
        required: zod_1.z.boolean().default(true),
    })).default([]),
    isActive: zod_1.z.boolean().default(true),
});
//# sourceMappingURL=action.js.map