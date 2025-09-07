import { z } from 'zod';
import { BaseEntitySchema, AttachmentSchema, CommentSchema, LocationSchema } from './common';
import { PermitType, PermitStatus } from '../enums';

export const PermitSchema = BaseEntitySchema.extend({
  number: z.string(),
  type: z.nativeEnum(PermitType),
  status: z.nativeEnum(PermitStatus),
  title: z.string(),
  description: z.string(),
  
  // Location and timing
  siteId: z.string(),
  assetId: z.string().optional(),
  location: LocationSchema.optional(),
  workArea: z.string(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  duration: z.number(), // in hours
  
  // Personnel
  requestedBy: z.string(),
  requestedAt: z.string().datetime(),
  permitHolderIds: z.array(z.string()),
  supervisorId: z.string().optional(),
  safetyOfficerId: z.string().optional(),
  
  // Work details
  workDescription: z.string(),
  equipmentRequired: z.array(z.string()).default([]),
  contractorCompany: z.string().optional(),
  
  // Risk assessment
  hazards: z.array(z.object({
    id: z.string(),
    category: z.string(),
    description: z.string(),
    riskLevel: z.number().min(1).max(5),
    controls: z.array(z.string()),
  })).default([]),
  
  overallRiskLevel: z.number().min(1).max(5).optional(),
  
  // Isolation requirements (LOTO)
  isolations: z.array(z.object({
    id: z.string(),
    type: z.enum(['ELECTRICAL', 'MECHANICAL', 'PNEUMATIC', 'HYDRAULIC', 'THERMAL', 'CHEMICAL']),
    equipment: z.string(),
    isolationPoint: z.string(),
    method: z.string(),
    lockedBy: z.string().optional(),
    lockedAt: z.string().datetime().optional(),
    lockNumber: z.string().optional(),
    verified: z.boolean().default(false),
    verifiedBy: z.string().optional(),
    verifiedAt: z.string().datetime().optional(),
  })).default([]),
  
  // Gas testing (for confined space, etc.)
  gasTests: z.array(z.object({
    id: z.string(),
    testType: z.enum(['OXYGEN', 'LEL', 'H2S', 'CO', 'TOXIC']),
    reading: z.number(),
    units: z.string(),
    acceptableRange: z.string(),
    isAcceptable: z.boolean(),
    testedBy: z.string(),
    testedAt: z.string().datetime(),
    equipment: z.string(),
    calibrationDate: z.string().datetime().optional(),
  })).default([]),
  
  // Approvals
  approvals: z.array(z.object({
    role: z.enum(['OPERATIONS', 'SAFETY', 'MAINTENANCE', 'ENVIRONMENTAL', 'SECURITY']),
    approver: z.string(),
    approvedAt: z.string().datetime().optional(),
    signature: z.string().optional(),
    conditions: z.string().optional(),
    comments: z.string().optional(),
  })).default([]),
  
  // Permit-specific requirements
  specificRequirements: z.record(z.any()).default({}),
  
  // Hot Work specific
  fireWatchRequired: z.boolean().optional(),
  fireWatcherId: z.string().optional(),
  hotWorkChecklist: z.array(z.object({
    item: z.string(),
    checked: z.boolean(),
    checkedBy: z.string().optional(),
    checkedAt: z.string().datetime().optional(),
  })).optional(),
  
  // Confined Space specific
  entryAttendantId: z.string().optional(),
  atmosphereMonitoring: z.object({
    continuous: z.boolean(),
    frequency: z.number().optional(), // minutes
    lastTest: z.string().datetime().optional(),
  }).optional(),
  
  // SIMOPS (Simultaneous Operations) check
  conflictingPermits: z.array(z.object({
    permitId: z.string(),
    permitNumber: z.string(),
    conflictType: z.string(),
    mitigation: z.string().optional(),
    overrideReason: z.string().optional(),
    overriddenBy: z.string().optional(),
  })).default([]),
  
  // Extensions and suspensions
  extensions: z.array(z.object({
    id: z.string(),
    requestedBy: z.string(),
    requestedAt: z.string().datetime(),
    approvedBy: z.string().optional(),
    approvedAt: z.string().datetime().optional(),
    newEndDate: z.string().datetime(),
    reason: z.string(),
  })).default([]),
  
  suspensions: z.array(z.object({
    id: z.string(),
    suspendedBy: z.string(),
    suspendedAt: z.string().datetime(),
    resumedBy: z.string().optional(),
    resumedAt: z.string().datetime().optional(),
    reason: z.string(),
  })).default([]),
  
  // Handback
  handbackBy: z.string().optional(),
  handbackAt: z.string().datetime().optional(),
  handbackComments: z.string().optional(),
  handbackChecklist: z.array(z.object({
    item: z.string(),
    checked: z.boolean(),
    checkedBy: z.string().optional(),
    checkedAt: z.string().datetime().optional(),
  })).optional(),
  
  // Communication
  attachments: z.array(AttachmentSchema).default([]),
  comments: z.array(CommentSchema).default([]),
  
  // Metadata
  tags: z.array(z.string()).default([]),
  customFields: z.record(z.any()).default({}),
});

export const PermitEventSchema = z.object({
  id: z.string(),
  permitId: z.string(),
  type: z.enum([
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
  data: z.record(z.any()),
  userId: z.string(),
  userName: z.string(),
  timestamp: z.string().datetime(),
});

export const PermitTemplateSchema = BaseEntitySchema.extend({
  name: z.string(),
  type: z.nativeEnum(PermitType),
  description: z.string(),
  
  // Standard hazards and controls for this permit type
  standardHazards: z.array(z.object({
    category: z.string(),
    description: z.string(),
    defaultRiskLevel: z.number().min(1).max(5),
    suggestedControls: z.array(z.string()),
  })).default([]),
  
  // Required fields and checklists
  requiredFields: z.array(z.string()).default([]),
  checklist: z.array(z.object({
    section: z.string(),
    items: z.array(z.object({
      id: z.string(),
      text: z.string(),
      required: z.boolean().default(true),
      applicableWhen: z.string().optional(), // condition
    })),
  })).default([]),
  
  // Approval workflow
  approvalWorkflow: z.array(z.object({
    stage: z.number(),
    role: z.string(),
    required: z.boolean().default(true),
    parallel: z.boolean().default(false), // can be done in parallel with other approvals at same stage
  })).default([]),
  
  // Default settings
  defaultDuration: z.number().default(8), // hours
  maxDuration: z.number().default(12), // hours
  gasTestingRequired: z.boolean().default(false),
  fireWatchRequired: z.boolean().default(false),
  
  isActive: z.boolean().default(true),
});

export type Permit = z.infer<typeof PermitSchema>;
export type PermitEvent = z.infer<typeof PermitEventSchema>;
export type PermitTemplate = z.infer<typeof PermitTemplateSchema>;