"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PermitTemplateSchema = exports.PermitEventSchema = exports.PermitSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
const enums_1 = require("../enums");
exports.PermitSchema = common_1.BaseEntitySchema.extend({
    number: zod_1.z.string(),
    type: zod_1.z.nativeEnum(enums_1.PermitType),
    status: zod_1.z.nativeEnum(enums_1.PermitStatus),
    title: zod_1.z.string(),
    description: zod_1.z.string(),
    // Location and timing
    siteId: zod_1.z.string(),
    assetId: zod_1.z.string().optional(),
    location: common_1.LocationSchema.optional(),
    workArea: zod_1.z.string(),
    startDate: zod_1.z.string().datetime(),
    endDate: zod_1.z.string().datetime(),
    duration: zod_1.z.number(),
    // Personnel
    requestedBy: zod_1.z.string(),
    requestedAt: zod_1.z.string().datetime(),
    permitHolderIds: zod_1.z.array(zod_1.z.string()),
    supervisorId: zod_1.z.string().optional(),
    safetyOfficerId: zod_1.z.string().optional(),
    // Work details
    workDescription: zod_1.z.string(),
    equipmentRequired: zod_1.z.array(zod_1.z.string()).default([]),
    contractorCompany: zod_1.z.string().optional(),
    // Risk assessment
    hazards: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        category: zod_1.z.string(),
        description: zod_1.z.string(),
        riskLevel: zod_1.z.number().min(1).max(5),
        controls: zod_1.z.array(zod_1.z.string()),
    })).default([]),
    overallRiskLevel: zod_1.z.number().min(1).max(5).optional(),
    // Isolation requirements (LOTO)
    isolations: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        type: zod_1.z.enum(['ELECTRICAL', 'MECHANICAL', 'PNEUMATIC', 'HYDRAULIC', 'THERMAL', 'CHEMICAL']),
        equipment: zod_1.z.string(),
        isolationPoint: zod_1.z.string(),
        method: zod_1.z.string(),
        lockedBy: zod_1.z.string().optional(),
        lockedAt: zod_1.z.string().datetime().optional(),
        lockNumber: zod_1.z.string().optional(),
        verified: zod_1.z.boolean().default(false),
        verifiedBy: zod_1.z.string().optional(),
        verifiedAt: zod_1.z.string().datetime().optional(),
    })).default([]),
    // Gas testing (for confined space, etc.)
    gasTests: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        testType: zod_1.z.enum(['OXYGEN', 'LEL', 'H2S', 'CO', 'TOXIC']),
        reading: zod_1.z.number(),
        units: zod_1.z.string(),
        acceptableRange: zod_1.z.string(),
        isAcceptable: zod_1.z.boolean(),
        testedBy: zod_1.z.string(),
        testedAt: zod_1.z.string().datetime(),
        equipment: zod_1.z.string(),
        calibrationDate: zod_1.z.string().datetime().optional(),
    })).default([]),
    // Approvals
    approvals: zod_1.z.array(zod_1.z.object({
        role: zod_1.z.enum(['OPERATIONS', 'SAFETY', 'MAINTENANCE', 'ENVIRONMENTAL', 'SECURITY']),
        approver: zod_1.z.string(),
        approvedAt: zod_1.z.string().datetime().optional(),
        signature: zod_1.z.string().optional(),
        conditions: zod_1.z.string().optional(),
        comments: zod_1.z.string().optional(),
    })).default([]),
    // Permit-specific requirements
    specificRequirements: zod_1.z.record(zod_1.z.any()).default({}),
    // Hot Work specific
    fireWatchRequired: zod_1.z.boolean().optional(),
    fireWatcherId: zod_1.z.string().optional(),
    hotWorkChecklist: zod_1.z.array(zod_1.z.object({
        item: zod_1.z.string(),
        checked: zod_1.z.boolean(),
        checkedBy: zod_1.z.string().optional(),
        checkedAt: zod_1.z.string().datetime().optional(),
    })).optional(),
    // Confined Space specific
    entryAttendantId: zod_1.z.string().optional(),
    atmosphereMonitoring: zod_1.z.object({
        continuous: zod_1.z.boolean(),
        frequency: zod_1.z.number().optional(),
        lastTest: zod_1.z.string().datetime().optional(),
    }).optional(),
    // SIMOPS (Simultaneous Operations) check
    conflictingPermits: zod_1.z.array(zod_1.z.object({
        permitId: zod_1.z.string(),
        permitNumber: zod_1.z.string(),
        conflictType: zod_1.z.string(),
        mitigation: zod_1.z.string().optional(),
        overrideReason: zod_1.z.string().optional(),
        overriddenBy: zod_1.z.string().optional(),
    })).default([]),
    // Extensions and suspensions
    extensions: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        requestedBy: zod_1.z.string(),
        requestedAt: zod_1.z.string().datetime(),
        approvedBy: zod_1.z.string().optional(),
        approvedAt: zod_1.z.string().datetime().optional(),
        newEndDate: zod_1.z.string().datetime(),
        reason: zod_1.z.string(),
    })).default([]),
    suspensions: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        suspendedBy: zod_1.z.string(),
        suspendedAt: zod_1.z.string().datetime(),
        resumedBy: zod_1.z.string().optional(),
        resumedAt: zod_1.z.string().datetime().optional(),
        reason: zod_1.z.string(),
    })).default([]),
    // Handback
    handbackBy: zod_1.z.string().optional(),
    handbackAt: zod_1.z.string().datetime().optional(),
    handbackComments: zod_1.z.string().optional(),
    handbackChecklist: zod_1.z.array(zod_1.z.object({
        item: zod_1.z.string(),
        checked: zod_1.z.boolean(),
        checkedBy: zod_1.z.string().optional(),
        checkedAt: zod_1.z.string().datetime().optional(),
    })).optional(),
    // Communication
    attachments: zod_1.z.array(common_1.AttachmentSchema).default([]),
    comments: zod_1.z.array(common_1.CommentSchema).default([]),
    // Metadata
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    customFields: zod_1.z.record(zod_1.z.any()).default({}),
});
exports.PermitEventSchema = zod_1.z.object({
    id: zod_1.z.string(),
    permitId: zod_1.z.string(),
    type: zod_1.z.enum([
        'REQUESTED',
        'RISK_ASSESSED',
        'ISOLATION_SET',
        'GAS_TEST_RECORDED',
        'APPROVED',
        'ACTIVATED',
        'SUSPENDED',
        'RESUMED',
        'EXTENDED',
        'HANDED_BACK',
        'CLOSED',
        'CANCELLED',
    ]),
    data: zod_1.z.record(zod_1.z.any()),
    userId: zod_1.z.string(),
    userName: zod_1.z.string(),
    timestamp: zod_1.z.string().datetime(),
});
exports.PermitTemplateSchema = common_1.BaseEntitySchema.extend({
    name: zod_1.z.string(),
    type: zod_1.z.nativeEnum(enums_1.PermitType),
    description: zod_1.z.string(),
    // Standard hazards and controls for this permit type
    standardHazards: zod_1.z.array(zod_1.z.object({
        category: zod_1.z.string(),
        description: zod_1.z.string(),
        defaultRiskLevel: zod_1.z.number().min(1).max(5),
        suggestedControls: zod_1.z.array(zod_1.z.string()),
    })).default([]),
    // Required fields and checklists
    requiredFields: zod_1.z.array(zod_1.z.string()).default([]),
    checklist: zod_1.z.array(zod_1.z.object({
        section: zod_1.z.string(),
        items: zod_1.z.array(zod_1.z.object({
            id: zod_1.z.string(),
            text: zod_1.z.string(),
            required: zod_1.z.boolean().default(true),
            applicableWhen: zod_1.z.string().optional(), // condition
        })),
    })).default([]),
    // Approval workflow
    approvalWorkflow: zod_1.z.array(zod_1.z.object({
        stage: zod_1.z.number(),
        role: zod_1.z.string(),
        required: zod_1.z.boolean().default(true),
        parallel: zod_1.z.boolean().default(false), // can be done in parallel with other approvals at same stage
    })).default([]),
    // Default settings
    defaultDuration: zod_1.z.number().default(8),
    maxDuration: zod_1.z.number().default(12),
    gasTestingRequired: zod_1.z.boolean().default(false),
    fireWatchRequired: zod_1.z.boolean().default(false),
    isActive: zod_1.z.boolean().default(true),
});
//# sourceMappingURL=permit.js.map