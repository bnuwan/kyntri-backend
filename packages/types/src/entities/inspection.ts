import { z } from 'zod';
import { BaseEntitySchema, AttachmentSchema, CommentSchema, LocationSchema } from './common';
import { InspectionStatus, FindingSeverity } from '../enums';

export const InspectionTemplateSchema = BaseEntitySchema.extend({
  name: z.string(),
  description: z.string(),
  category: z.string(),
  frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY', 'ON_DEMAND']),
  estimatedDuration: z.number().optional(), // in minutes
  
  sections: z.array(z.object({
    id: z.string(),
    title: z.string(),
    description: z.string().optional(),
    order: z.number(),
    
    questions: z.array(z.object({
      id: z.string(),
      text: z.string(),
      type: z.enum([
        'YES_NO',
        'MULTIPLE_CHOICE',
        'TEXT',
        'NUMBER',
        'RATING',
        'CHECKLIST',
        'PHOTO',
        'SIGNATURE',
      ]),
      required: z.boolean().default(true),
      order: z.number(),
      
      // Configuration based on type
      options: z.array(z.string()).optional(), // for multiple choice, checklist
      minValue: z.number().optional(), // for number, rating
      maxValue: z.number().optional(), // for number, rating
      placeholder: z.string().optional(), // for text
      
      // Scoring and risk assessment
      weight: z.number().default(1),
      scoringRules: z.array(z.object({
        condition: z.string(), // e.g., "answer === 'NO'"
        score: z.number(),
        severity: z.nativeEnum(FindingSeverity).optional(),
        actionRequired: z.boolean().default(false),
        suggestedAction: z.string().optional(),
      })).default([]),
      
      // Conditional logic
      showWhen: z.string().optional(), // condition for showing this question
      requiredWhen: z.string().optional(), // condition for making this question required
    })),
  })),
  
  // Scoring configuration
  scoringMethod: z.enum(['WEIGHTED_AVERAGE', 'TOTAL_POINTS', 'PERCENTAGE']).default('PERCENTAGE'),
  passingScore: z.number().optional(),
  
  // Auto-action rules
  actionRules: z.array(z.object({
    condition: z.string(), // e.g., "score < 80 OR hasCriticalFindings"
    actionType: z.enum(['CREATE_ACTION', 'NOTIFY', 'ESCALATE']),
    actionTemplate: z.string().optional(),
    assignTo: z.string().optional(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).optional(),
    dueInDays: z.number().optional(),
  })).default([]),
  
  isActive: z.boolean().default(true),
  applicableSiteIds: z.array(z.string()).default([]),
  applicableAssetTypes: z.array(z.string()).default([]),
});

export const InspectionSchema = BaseEntitySchema.extend({
  templateId: z.string(),
  templateName: z.string(),
  status: z.nativeEnum(InspectionStatus),
  
  // Scheduling
  scheduledDate: z.string().datetime(),
  startedAt: z.string().datetime().optional(),
  completedAt: z.string().datetime().optional(),
  dueDate: z.string().datetime().optional(),
  
  // Assignment
  assignedTo: z.string(),
  inspectorIds: z.array(z.string()).default([]),
  
  // Location
  siteId: z.string(),
  assetId: z.string().optional(),
  location: LocationSchema.optional(),
  area: z.string().optional(),
  
  // Responses
  responses: z.array(z.object({
    questionId: z.string(),
    sectionId: z.string(),
    answer: z.union([
      z.string(),
      z.number(),
      z.boolean(),
      z.array(z.string()),
    ]).optional(),
    score: z.number().optional(),
    notes: z.string().optional(),
    attachments: z.array(AttachmentSchema).default([]),
    location: LocationSchema.optional(),
    answeredAt: z.string().datetime().optional(),
    answeredBy: z.string().optional(),
  })).default([]),
  
  // Findings
  findings: z.array(z.object({
    id: z.string(),
    questionId: z.string().optional(),
    sectionId: z.string().optional(),
    description: z.string(),
    severity: z.nativeEnum(FindingSeverity),
    category: z.string().optional(),
    location: LocationSchema.optional(),
    photos: z.array(AttachmentSchema).default([]),
    recommendedActions: z.array(z.string()).default([]),
    actionCreated: z.boolean().default(false),
    actionId: z.string().optional(),
  })).default([]),
  
  // Scoring
  totalScore: z.number().optional(),
  maxPossibleScore: z.number().optional(),
  percentageScore: z.number().optional(),
  passed: z.boolean().optional(),
  
  // Summary
  summary: z.object({
    totalQuestions: z.number(),
    answeredQuestions: z.number(),
    findingsCount: z.object({
      critical: z.number(),
      major: z.number(),
      minor: z.number(),
      observation: z.number(),
    }),
    actionsCreated: z.number(),
  }).optional(),
  
  // Weather conditions (for outdoor inspections)
  weatherConditions: z.object({
    temperature: z.number().optional(),
    humidity: z.number().optional(),
    windSpeed: z.number().optional(),
    conditions: z.string().optional(), // sunny, cloudy, rainy, etc.
  }).optional(),
  
  // Communication
  attachments: z.array(AttachmentSchema).default([]),
  comments: z.array(CommentSchema).default([]),
  
  // Follow-up
  followUpRequired: z.boolean().default(false),
  followUpDate: z.string().datetime().optional(),
  followUpNotes: z.string().optional(),
  
  // Metadata
  tags: z.array(z.string()).default([]),
  customFields: z.record(z.any()).default({}),
});

export const InspectionEventSchema = z.object({
  id: z.string(),
  inspectionId: z.string(),
  type: z.enum([
    'SCHEDULED',
    'STARTED',
    'RESPONSE_RECORDED',
    'FINDING_ADDED',
    'ACTION_CREATED',
    'COMPLETED',
    'OVERDUE',
  ]),
  data: z.record(z.any()),
  userId: z.string(),
  userName: z.string(),
  timestamp: z.string().datetime(),
});

export const InspectionScheduleSchema = BaseEntitySchema.extend({
  templateId: z.string(),
  templateName: z.string(),
  siteId: z.string(),
  assetId: z.string().optional(),
  
  // Schedule configuration
  frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']),
  interval: z.number().default(1), // every N periods
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional(),
  
  // Assignment
  assignedTo: z.string(),
  backupAssigneeIds: z.array(z.string()).default([]),
  
  // Next inspection
  nextDueDate: z.string().datetime(),
  lastInspectionId: z.string().optional(),
  lastInspectionDate: z.string().datetime().optional(),
  
  // Notifications
  reminderDays: z.array(z.number()).default([7, 3, 1]), // days before due date
  escalationDays: z.number().default(1), // days after due date
  
  isActive: z.boolean().default(true),
});

export type InspectionTemplate = z.infer<typeof InspectionTemplateSchema>;
export type Inspection = z.infer<typeof InspectionSchema>;
export type InspectionEvent = z.infer<typeof InspectionEventSchema>;
export type InspectionSchedule = z.infer<typeof InspectionScheduleSchema>;