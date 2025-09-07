import { z } from 'zod';
import { BaseEntitySchema, AttachmentSchema, CommentSchema } from './common';
import { ActionStatus, ActionType } from '../enums';

export const ActionSchema = BaseEntitySchema.extend({
  title: z.string(),
  description: z.string(),
  type: z.nativeEnum(ActionType),
  status: z.nativeEnum(ActionStatus),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  
  // Assignment
  assignedTo: z.string(),
  assignedBy: z.string(),
  assignedAt: z.string().datetime(),
  
  // Dates
  dueDate: z.string().datetime(),
  startedAt: z.string().datetime().optional(),
  completedAt: z.string().datetime().optional(),
  verifiedAt: z.string().datetime().optional(),
  closedAt: z.string().datetime().optional(),
  
  // Source
  sourceType: z.enum(['INCIDENT', 'INSPECTION', 'AUDIT', 'OBSERVATION', 'MANUAL']),
  sourceId: z.string().optional(),
  
  // Site and asset
  siteId: z.string(),
  assetId: z.string().optional(),
  
  // Verification
  verificationRequired: z.boolean().default(true),
  verifiedBy: z.string().optional(),
  verificationNotes: z.string().optional(),
  verificationEvidence: z.array(AttachmentSchema).default([]),
  
  // Effectiveness review
  effectivenessReviewRequired: z.boolean().default(false),
  effectivenessReviewDate: z.string().datetime().optional(),
  effectivenessReviewNotes: z.string().optional(),
  
  // Recurrence
  isRecurring: z.boolean().default(false),
  recurringPattern: z.object({
    frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']),
    interval: z.number().default(1),
    endDate: z.string().datetime().optional(),
  }).optional(),
  
  // Cost tracking
  estimatedCost: z.number().optional(),
  actualCost: z.number().optional(),
  currency: z.string().default('USD'),
  
  // Progress tracking
  progressPercent: z.number().min(0).max(100).default(0),
  milestones: z.array(z.object({
    id: z.string(),
    title: z.string(),
    description: z.string().optional(),
    dueDate: z.string().datetime(),
    completedAt: z.string().datetime().optional(),
    completedBy: z.string().optional(),
  })).default([]),
  
  // Communication
  attachments: z.array(AttachmentSchema).default([]),
  comments: z.array(CommentSchema).default([]),
  
  // Risk assessment
  riskReduction: z.object({
    before: z.number().min(1).max(5).optional(),
    after: z.number().min(1).max(5).optional(),
    method: z.string().optional(),
  }).optional(),
  
  // Compliance
  regulatoryRequirement: z.string().optional(),
  standardReference: z.string().optional(),
  
  // Metadata
  tags: z.array(z.string()).default([]),
  customFields: z.record(z.any()).default({}),
});

export const ActionEventSchema = z.object({
  id: z.string(),
  actionId: z.string(),
  type: z.enum([
    'CREATED',
    'ASSIGNED',
    'STATUS_CHANGED',
    'PROGRESS_UPDATED',
    'COMMENT_ADDED',
    'ATTACHMENT_ADDED',
    'VERIFICATION_COMPLETED',
    'CLOSED',
  ]),
  data: z.record(z.any()),
  userId: z.string(),
  userName: z.string(),
  timestamp: z.string().datetime(),
});

export const ActionTemplateSchema = BaseEntitySchema.extend({
  title: z.string(),
  description: z.string(),
  type: z.nativeEnum(ActionType),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  estimatedDuration: z.number().optional(), // in days
  category: z.string(),
  applicableHazards: z.array(z.string()).default([]),
  requiredResources: z.array(z.string()).default([]),
  checklist: z.array(z.object({
    id: z.string(),
    item: z.string(),
    required: z.boolean().default(true),
  })).default([]),
  isActive: z.boolean().default(true),
});

export type Action = z.infer<typeof ActionSchema>;
export type ActionEvent = z.infer<typeof ActionEventSchema>;
export type ActionTemplate = z.infer<typeof ActionTemplateSchema>;