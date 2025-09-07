import { z } from 'zod';
import { ActionStatus, ActionType } from '../enums';
export declare const ActionSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    title: z.ZodString;
    description: z.ZodString;
    type: z.ZodNativeEnum<typeof ActionType>;
    status: z.ZodNativeEnum<typeof ActionStatus>;
    priority: z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>;
    assignedTo: z.ZodString;
    assignedBy: z.ZodString;
    assignedAt: z.ZodString;
    dueDate: z.ZodString;
    startedAt: z.ZodOptional<z.ZodString>;
    completedAt: z.ZodOptional<z.ZodString>;
    verifiedAt: z.ZodOptional<z.ZodString>;
    closedAt: z.ZodOptional<z.ZodString>;
    sourceType: z.ZodEnum<["INCIDENT", "INSPECTION", "AUDIT", "OBSERVATION", "MANUAL"]>;
    sourceId: z.ZodOptional<z.ZodString>;
    siteId: z.ZodString;
    assetId: z.ZodOptional<z.ZodString>;
    verificationRequired: z.ZodDefault<z.ZodBoolean>;
    verifiedBy: z.ZodOptional<z.ZodString>;
    verificationNotes: z.ZodOptional<z.ZodString>;
    verificationEvidence: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        filename: z.ZodString;
        mimeType: z.ZodString;
        size: z.ZodNumber;
        s3Key: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }, {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }>, "many">>;
    effectivenessReviewRequired: z.ZodDefault<z.ZodBoolean>;
    effectivenessReviewDate: z.ZodOptional<z.ZodString>;
    effectivenessReviewNotes: z.ZodOptional<z.ZodString>;
    isRecurring: z.ZodDefault<z.ZodBoolean>;
    recurringPattern: z.ZodOptional<z.ZodObject<{
        frequency: z.ZodEnum<["DAILY", "WEEKLY", "MONTHLY", "QUARTERLY", "YEARLY"]>;
        interval: z.ZodDefault<z.ZodNumber>;
        endDate: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
        interval: number;
        endDate?: string | undefined;
    }, {
        frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
        interval?: number | undefined;
        endDate?: string | undefined;
    }>>;
    estimatedCost: z.ZodOptional<z.ZodNumber>;
    actualCost: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodDefault<z.ZodString>;
    progressPercent: z.ZodDefault<z.ZodNumber>;
    milestones: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        dueDate: z.ZodString;
        completedAt: z.ZodOptional<z.ZodString>;
        completedBy: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        title: string;
        dueDate: string;
        description?: string | undefined;
        completedAt?: string | undefined;
        completedBy?: string | undefined;
    }, {
        id: string;
        title: string;
        dueDate: string;
        description?: string | undefined;
        completedAt?: string | undefined;
        completedBy?: string | undefined;
    }>, "many">>;
    attachments: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        filename: z.ZodString;
        mimeType: z.ZodString;
        size: z.ZodNumber;
        s3Key: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }, {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }>, "many">>;
    comments: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        content: z.ZodString;
        userId: z.ZodString;
        userName: z.ZodString;
        createdAt: z.ZodString;
        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            filename: z.ZodString;
            mimeType: z.ZodString;
            size: z.ZodNumber;
            s3Key: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }, {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        userId: string;
        id: string;
        createdAt: string;
        content: string;
        userName: string;
        attachments?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
    }, {
        userId: string;
        id: string;
        createdAt: string;
        content: string;
        userName: string;
        attachments?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
    }>, "many">>;
    riskReduction: z.ZodOptional<z.ZodObject<{
        before: z.ZodOptional<z.ZodNumber>;
        after: z.ZodOptional<z.ZodNumber>;
        method: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        before?: number | undefined;
        after?: number | undefined;
        method?: string | undefined;
    }, {
        before?: number | undefined;
        after?: number | undefined;
        method?: string | undefined;
    }>>;
    regulatoryRequirement: z.ZodOptional<z.ZodString>;
    standardReference: z.ZodOptional<z.ZodString>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    customFields: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    siteId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: ActionType;
    status: ActionStatus;
    attachments: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[];
    description: string;
    title: string;
    assignedTo: string;
    comments: {
        userId: string;
        id: string;
        createdAt: string;
        content: string;
        userName: string;
        attachments?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
    }[];
    tags: string[];
    customFields: Record<string, any>;
    priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
    dueDate: string;
    assignedBy: string;
    assignedAt: string;
    sourceType: "OBSERVATION" | "INCIDENT" | "INSPECTION" | "AUDIT" | "MANUAL";
    verificationRequired: boolean;
    verificationEvidence: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[];
    effectivenessReviewRequired: boolean;
    isRecurring: boolean;
    currency: string;
    progressPercent: number;
    milestones: {
        id: string;
        title: string;
        dueDate: string;
        description?: string | undefined;
        completedAt?: string | undefined;
        completedBy?: string | undefined;
    }[];
    assetId?: string | undefined;
    startedAt?: string | undefined;
    completedAt?: string | undefined;
    verifiedAt?: string | undefined;
    closedAt?: string | undefined;
    sourceId?: string | undefined;
    verifiedBy?: string | undefined;
    verificationNotes?: string | undefined;
    effectivenessReviewDate?: string | undefined;
    effectivenessReviewNotes?: string | undefined;
    recurringPattern?: {
        frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
        interval: number;
        endDate?: string | undefined;
    } | undefined;
    estimatedCost?: number | undefined;
    actualCost?: number | undefined;
    riskReduction?: {
        before?: number | undefined;
        after?: number | undefined;
        method?: string | undefined;
    } | undefined;
    regulatoryRequirement?: string | undefined;
    standardReference?: string | undefined;
}, {
    tenantId: string;
    siteId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: ActionType;
    status: ActionStatus;
    description: string;
    title: string;
    assignedTo: string;
    priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
    dueDate: string;
    assignedBy: string;
    assignedAt: string;
    sourceType: "OBSERVATION" | "INCIDENT" | "INSPECTION" | "AUDIT" | "MANUAL";
    attachments?: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[] | undefined;
    assetId?: string | undefined;
    comments?: {
        userId: string;
        id: string;
        createdAt: string;
        content: string;
        userName: string;
        attachments?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
    }[] | undefined;
    tags?: string[] | undefined;
    customFields?: Record<string, any> | undefined;
    startedAt?: string | undefined;
    completedAt?: string | undefined;
    verifiedAt?: string | undefined;
    closedAt?: string | undefined;
    sourceId?: string | undefined;
    verificationRequired?: boolean | undefined;
    verifiedBy?: string | undefined;
    verificationNotes?: string | undefined;
    verificationEvidence?: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[] | undefined;
    effectivenessReviewRequired?: boolean | undefined;
    effectivenessReviewDate?: string | undefined;
    effectivenessReviewNotes?: string | undefined;
    isRecurring?: boolean | undefined;
    recurringPattern?: {
        frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
        interval?: number | undefined;
        endDate?: string | undefined;
    } | undefined;
    estimatedCost?: number | undefined;
    actualCost?: number | undefined;
    currency?: string | undefined;
    progressPercent?: number | undefined;
    milestones?: {
        id: string;
        title: string;
        dueDate: string;
        description?: string | undefined;
        completedAt?: string | undefined;
        completedBy?: string | undefined;
    }[] | undefined;
    riskReduction?: {
        before?: number | undefined;
        after?: number | undefined;
        method?: string | undefined;
    } | undefined;
    regulatoryRequirement?: string | undefined;
    standardReference?: string | undefined;
}>;
export declare const ActionEventSchema: z.ZodObject<{
    id: z.ZodString;
    actionId: z.ZodString;
    type: z.ZodEnum<["CREATED", "ASSIGNED", "STATUS_CHANGED", "PROGRESS_UPDATED", "COMMENT_ADDED", "ATTACHMENT_ADDED", "VERIFICATION_COMPLETED", "CLOSED"]>;
    data: z.ZodRecord<z.ZodString, z.ZodAny>;
    userId: z.ZodString;
    userName: z.ZodString;
    timestamp: z.ZodString;
}, "strip", z.ZodTypeAny, {
    userId: string;
    id: string;
    type: "CLOSED" | "CREATED" | "ASSIGNED" | "STATUS_CHANGED" | "PROGRESS_UPDATED" | "COMMENT_ADDED" | "ATTACHMENT_ADDED" | "VERIFICATION_COMPLETED";
    timestamp: string;
    userName: string;
    data: Record<string, any>;
    actionId: string;
}, {
    userId: string;
    id: string;
    type: "CLOSED" | "CREATED" | "ASSIGNED" | "STATUS_CHANGED" | "PROGRESS_UPDATED" | "COMMENT_ADDED" | "ATTACHMENT_ADDED" | "VERIFICATION_COMPLETED";
    timestamp: string;
    userName: string;
    data: Record<string, any>;
    actionId: string;
}>;
export declare const ActionTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    title: z.ZodString;
    description: z.ZodString;
    type: z.ZodNativeEnum<typeof ActionType>;
    priority: z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>;
    estimatedDuration: z.ZodOptional<z.ZodNumber>;
    category: z.ZodString;
    applicableHazards: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    requiredResources: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    checklist: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        item: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        item: string;
        required: boolean;
    }, {
        id: string;
        item: string;
        required?: boolean | undefined;
    }>, "many">>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: ActionType;
    isActive: boolean;
    description: string;
    title: string;
    category: string;
    priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
    applicableHazards: string[];
    requiredResources: string[];
    checklist: {
        id: string;
        item: string;
        required: boolean;
    }[];
    estimatedDuration?: number | undefined;
}, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: ActionType;
    description: string;
    title: string;
    category: string;
    priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
    isActive?: boolean | undefined;
    estimatedDuration?: number | undefined;
    applicableHazards?: string[] | undefined;
    requiredResources?: string[] | undefined;
    checklist?: {
        id: string;
        item: string;
        required?: boolean | undefined;
    }[] | undefined;
}>;
export type Action = z.infer<typeof ActionSchema>;
export type ActionEvent = z.infer<typeof ActionEventSchema>;
export type ActionTemplate = z.infer<typeof ActionTemplateSchema>;
//# sourceMappingURL=action.d.ts.map