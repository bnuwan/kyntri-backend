import { z } from 'zod';
import { BaseEntitySchema, AttachmentSchema, LocationSchema, CommentSchema } from './common';
import { IncidentSeverity, IncidentStatus, HazardCategory } from '../enums';

export const IncidentSchema = BaseEntitySchema.extend({
  title: z.string(),
  description: z.string(),
  siteId: z.string(),
  assetId: z.string().optional(),
  location: LocationSchema.optional(),
  severity: z.nativeEnum(IncidentSeverity),
  status: z.nativeEnum(IncidentStatus),
  reportedBy: z.string(),
  reportedAt: z.string().datetime(),
  occurredAt: z.string().datetime(),
  discoveredAt: z.string().datetime().optional(),
  assignedTo: z.string().optional(),
  category: z.nativeEnum(HazardCategory).optional(),
  subcategory: z.string().optional(),
  potentialSeverity: z.nativeEnum(IncidentSeverity).optional(),
  
  // People involved
  injured: z.array(z.object({
    personId: z.string().optional(),
    name: z.string(),
    role: z.string(),
    injuryType: z.string(),
    bodyPart: z.string(),
    treatmentRequired: z.boolean(),
    hospitalizedDays: z.number().optional(),
  })).default([]),
  
  witnesses: z.array(z.object({
    personId: z.string().optional(),
    name: z.string(),
    contactInfo: z.string(),
    statement: z.string().optional(),
  })).default([]),

  // Investigation
  investigationStartedAt: z.string().datetime().optional(),
  investigationCompletedAt: z.string().datetime().optional(),
  rootCause: z.string().optional(),
  contributingFactors: z.array(z.string()).default([]),
  
  // Regulatory
  reportableToAuthorities: z.boolean().default(false),
  authoritiesNotifiedAt: z.string().datetime().optional(),
  regulatoryReference: z.string().optional(),

  // Attachments and comments
  attachments: z.array(AttachmentSchema).default([]),
  comments: z.array(CommentSchema).default([]),
  
  // Metadata
  tags: z.array(z.string()).default([]),
  customFields: z.record(z.any()).default({}),
});

export const IncidentEventSchema = z.object({
  id: z.string(),
  incidentId: z.string(),
  type: z.enum(['STATUS_CHANGE', 'ASSIGNMENT', 'COMMENT', 'ATTACHMENT', 'INVESTIGATION_UPDATE']),
  data: z.record(z.any()),
  userId: z.string(),
  userName: z.string(),
  timestamp: z.string().datetime(),
});

export const InvestigationSchema = BaseEntitySchema.extend({
  incidentId: z.string(),
  methodology: z.enum(['5_WHY', 'FISHBONE', 'FAULT_TREE', 'TIMELINE', 'CUSTOM']),
  leadInvestigatorId: z.string(),
  teamMemberIds: z.array(z.string()).default([]),
  startedAt: z.string().datetime(),
  completedAt: z.string().datetime().optional(),
  
  steps: z.array(z.object({
    stepNumber: z.number(),
    title: z.string(),
    description: z.string(),
    findings: z.string().optional(),
    evidence: z.array(AttachmentSchema).default([]),
    completedAt: z.string().datetime().optional(),
  })).default([]),
  
  rootCauseAnalysis: z.object({
    immediateActions: z.array(z.string()).default([]),
    rootCauses: z.array(z.string()).default([]),
    contributingFactors: z.array(z.string()).default([]),
    lessonsLearned: z.string().optional(),
  }).optional(),
  
  recommendations: z.array(z.object({
    id: z.string(),
    description: z.string(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
    assignedTo: z.string().optional(),
    dueDate: z.string().datetime().optional(),
    implemented: z.boolean().default(false),
  })).default([]),
});

export type Incident = z.infer<typeof IncidentSchema>;
export type IncidentEvent = z.infer<typeof IncidentEventSchema>;
export type Investigation = z.infer<typeof InvestigationSchema>;