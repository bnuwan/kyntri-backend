"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InspectionScheduleSchema = exports.InspectionEventSchema = exports.InspectionSchema = exports.InspectionTemplateSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
const enums_1 = require("../enums");
exports.InspectionTemplateSchema = common_1.BaseEntitySchema.extend({
    name: zod_1.z.string(),
    description: zod_1.z.string(),
    category: zod_1.z.string(),
    frequency: zod_1.z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY', 'ON_DEMAND']),
    estimatedDuration: zod_1.z.number().optional(),
    sections: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        title: zod_1.z.string(),
        description: zod_1.z.string().optional(),
        order: zod_1.z.number(),
        questions: zod_1.z.array(zod_1.z.object({
            id: zod_1.z.string(),
            text: zod_1.z.string(),
            type: zod_1.z.enum([
                'YES_NO',
                'MULTIPLE_CHOICE',
                'TEXT',
                'NUMBER',
                'RATING',
                'CHECKLIST',
                'PHOTO',
                'SIGNATURE',
            ]),
            required: zod_1.z.boolean().default(true),
            order: zod_1.z.number(),
            // Configuration based on type
            options: zod_1.z.array(zod_1.z.string()).optional(),
            minValue: zod_1.z.number().optional(),
            maxValue: zod_1.z.number().optional(),
            placeholder: zod_1.z.string().optional(),
            // Scoring and risk assessment
            weight: zod_1.z.number().default(1),
            scoringRules: zod_1.z.array(zod_1.z.object({
                condition: zod_1.z.string(),
                score: zod_1.z.number(),
                severity: zod_1.z.nativeEnum(enums_1.FindingSeverity).optional(),
                actionRequired: zod_1.z.boolean().default(false),
                suggestedAction: zod_1.z.string().optional(),
            })).default([]),
            // Conditional logic
            showWhen: zod_1.z.string().optional(),
            requiredWhen: zod_1.z.string().optional(), // condition for making this question required
        })),
    })),
    // Scoring configuration
    scoringMethod: zod_1.z.enum(['WEIGHTED_AVERAGE', 'TOTAL_POINTS', 'PERCENTAGE']).default('PERCENTAGE'),
    passingScore: zod_1.z.number().optional(),
    // Auto-action rules
    actionRules: zod_1.z.array(zod_1.z.object({
        condition: zod_1.z.string(),
        actionType: zod_1.z.enum(['CREATE_ACTION', 'NOTIFY', 'ESCALATE']),
        actionTemplate: zod_1.z.string().optional(),
        assignTo: zod_1.z.string().optional(),
        priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).optional(),
        dueInDays: zod_1.z.number().optional(),
    })).default([]),
    isActive: zod_1.z.boolean().default(true),
    applicableSiteIds: zod_1.z.array(zod_1.z.string()).default([]),
    applicableAssetTypes: zod_1.z.array(zod_1.z.string()).default([]),
});
exports.InspectionSchema = common_1.BaseEntitySchema.extend({
    templateId: zod_1.z.string(),
    templateName: zod_1.z.string(),
    status: zod_1.z.nativeEnum(enums_1.InspectionStatus),
    // Scheduling
    scheduledDate: zod_1.z.string().datetime(),
    startedAt: zod_1.z.string().datetime().optional(),
    completedAt: zod_1.z.string().datetime().optional(),
    dueDate: zod_1.z.string().datetime().optional(),
    // Assignment
    assignedTo: zod_1.z.string(),
    inspectorIds: zod_1.z.array(zod_1.z.string()).default([]),
    // Location
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    location: common_1.LocationSchema.optional(),
    area: zod_1.z.string().optional(),
    // Responses
    responses: zod_1.z.array(zod_1.z.object({
        questionId: zod_1.z.string(),
        sectionId: zod_1.z.string(),
        answer: zod_1.z.union([
            zod_1.z.string(),
            zod_1.z.number(),
            zod_1.z.boolean(),
            zod_1.z.array(zod_1.z.string()),
        ]).optional(),
        score: zod_1.z.number().optional(),
        notes: zod_1.z.string().optional(),
        attachments: zod_1.z.array(common_1.AttachmentSchema).default([]),
        location: common_1.LocationSchema.optional(),
        answeredAt: zod_1.z.string().datetime().optional(),
        answeredBy: zod_1.z.string().optional(),
    })).default([]),
    // Findings
    findings: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        questionId: zod_1.z.string().optional(),
        sectionId: zod_1.z.string().optional(),
        description: zod_1.z.string(),
        severity: zod_1.z.nativeEnum(enums_1.FindingSeverity),
        category: zod_1.z.string().optional(),
        location: common_1.LocationSchema.optional(),
        photos: zod_1.z.array(common_1.AttachmentSchema).default([]),
        recommendedActions: zod_1.z.array(zod_1.z.string()).default([]),
        actionCreated: zod_1.z.boolean().default(false),
        actionId: zod_1.z.string().optional(),
    })).default([]),
    // Scoring
    totalScore: zod_1.z.number().optional(),
    maxPossibleScore: zod_1.z.number().optional(),
    percentageScore: zod_1.z.number().optional(),
    passed: zod_1.z.boolean().optional(),
    // Summary
    summary: zod_1.z.object({
        totalQuestions: zod_1.z.number(),
        answeredQuestions: zod_1.z.number(),
        findingsCount: zod_1.z.object({
            critical: zod_1.z.number(),
            major: zod_1.z.number(),
            minor: zod_1.z.number(),
            observation: zod_1.z.number(),
        }),
        actionsCreated: zod_1.z.number(),
    }).optional(),
    // Weather conditions (for outdoor inspections)
    weatherConditions: zod_1.z.object({
        temperature: zod_1.z.number().optional(),
        humidity: zod_1.z.number().optional(),
        windSpeed: zod_1.z.number().optional(),
        conditions: zod_1.z.string().optional(), // sunny, cloudy, rainy, etc.
    }).optional(),
    // Communication
    attachments: zod_1.z.array(common_1.AttachmentSchema).default([]),
    comments: zod_1.z.array(common_1.CommentSchema).default([]),
    // Follow-up
    followUpRequired: zod_1.z.boolean().default(false),
    followUpDate: zod_1.z.string().datetime().optional(),
    followUpNotes: zod_1.z.string().optional(),
    // Metadata
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.InspectionEventSchema = zod_1.z.object({
    id: zod_1.z.string(),
    inspectionId: zod_1.z.string(),
    type: zod_1.z.enum([
        'SCHEDULED',
        'STARTED',
        'RESPONSE_RECORDED',
        'FINDING_ADDED',
        'ACTION_CREATED',
        'COMPLETED',
        'OVERDUE',
    ]),
    data: zod_1.z.record(zod_1.z.any()),
    userId: zod_1.z.string(),
    userName: zod_1.z.string(),
    timestamp: zod_1.z.string().datetime(),
});
exports.InspectionScheduleSchema = common_1.BaseEntitySchema.extend({
    templateId: zod_1.z.string(),
    templateName: zod_1.z.string(),
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    // Schedule configuration
    frequency: zod_1.z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']),
    interval: zod_1.z.number().default(1),
    startDate: zod_1.z.string().datetime(),
    endDate: zod_1.z.string().datetime().optional(),
    // Assignment
    assignedTo: zod_1.z.string(),
    backupAssigneeIds: zod_1.z.array(zod_1.z.string()).default([]),
    // Next inspection
    nextDueDate: zod_1.z.string().datetime(),
    lastInspectionId: zod_1.z.string().optional(),
    lastInspectionDate: zod_1.z.string().datetime().optional(),
    // Notifications
    reminderDays: zod_1.z.array(zod_1.z.number()).default([7, 3, 1]),
    escalationDays: zod_1.z.number().default(1),
    isActive: zod_1.z.boolean().default(true),
});
//# sourceMappingURL=inspection.js.map