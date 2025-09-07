import { z } from 'zod';
import { InspectionStatus, FindingSeverity } from '../enums';
export declare const InspectionTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    name: z.ZodString;
    description: z.ZodString;
    category: z.ZodString;
    frequency: z.ZodEnum<["DAILY", "WEEKLY", "MONTHLY", "QUARTERLY", "YEARLY", "ON_DEMAND"]>;
    estimatedDuration: z.ZodOptional<z.ZodNumber>;
    sections: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        order: z.ZodNumber;
        questions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            text: z.ZodString;
            type: z.ZodEnum<["YES_NO", "MULTIPLE_CHOICE", "TEXT", "NUMBER", "RATING", "CHECKLIST", "PHOTO", "SIGNATURE"]>;
            required: z.ZodDefault<z.ZodBoolean>;
            order: z.ZodNumber;
            options: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            minValue: z.ZodOptional<z.ZodNumber>;
            maxValue: z.ZodOptional<z.ZodNumber>;
            placeholder: z.ZodOptional<z.ZodString>;
            weight: z.ZodDefault<z.ZodNumber>;
            scoringRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
                condition: z.ZodString;
                score: z.ZodNumber;
                severity: z.ZodOptional<z.ZodNativeEnum<typeof FindingSeverity>>;
                actionRequired: z.ZodDefault<z.ZodBoolean>;
                suggestedAction: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                condition: string;
                score: number;
                actionRequired: boolean;
                severity?: FindingSeverity | undefined;
                suggestedAction?: string | undefined;
            }, {
                condition: string;
                score: number;
                severity?: FindingSeverity | undefined;
                actionRequired?: boolean | undefined;
                suggestedAction?: string | undefined;
            }>, "many">>;
            showWhen: z.ZodOptional<z.ZodString>;
            requiredWhen: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            type: "YES_NO" | "MULTIPLE_CHOICE" | "TEXT" | "NUMBER" | "RATING" | "CHECKLIST" | "PHOTO" | "SIGNATURE";
            required: boolean;
            text: string;
            order: number;
            weight: number;
            scoringRules: {
                condition: string;
                score: number;
                actionRequired: boolean;
                severity?: FindingSeverity | undefined;
                suggestedAction?: string | undefined;
            }[];
            options?: string[] | undefined;
            minValue?: number | undefined;
            maxValue?: number | undefined;
            placeholder?: string | undefined;
            showWhen?: string | undefined;
            requiredWhen?: string | undefined;
        }, {
            id: string;
            type: "YES_NO" | "MULTIPLE_CHOICE" | "TEXT" | "NUMBER" | "RATING" | "CHECKLIST" | "PHOTO" | "SIGNATURE";
            text: string;
            order: number;
            options?: string[] | undefined;
            required?: boolean | undefined;
            minValue?: number | undefined;
            maxValue?: number | undefined;
            placeholder?: string | undefined;
            weight?: number | undefined;
            scoringRules?: {
                condition: string;
                score: number;
                severity?: FindingSeverity | undefined;
                actionRequired?: boolean | undefined;
                suggestedAction?: string | undefined;
            }[] | undefined;
            showWhen?: string | undefined;
            requiredWhen?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        id: string;
        title: string;
        order: number;
        questions: {
            id: string;
            type: "YES_NO" | "MULTIPLE_CHOICE" | "TEXT" | "NUMBER" | "RATING" | "CHECKLIST" | "PHOTO" | "SIGNATURE";
            required: boolean;
            text: string;
            order: number;
            weight: number;
            scoringRules: {
                condition: string;
                score: number;
                actionRequired: boolean;
                severity?: FindingSeverity | undefined;
                suggestedAction?: string | undefined;
            }[];
            options?: string[] | undefined;
            minValue?: number | undefined;
            maxValue?: number | undefined;
            placeholder?: string | undefined;
            showWhen?: string | undefined;
            requiredWhen?: string | undefined;
        }[];
        description?: string | undefined;
    }, {
        id: string;
        title: string;
        order: number;
        questions: {
            id: string;
            type: "YES_NO" | "MULTIPLE_CHOICE" | "TEXT" | "NUMBER" | "RATING" | "CHECKLIST" | "PHOTO" | "SIGNATURE";
            text: string;
            order: number;
            options?: string[] | undefined;
            required?: boolean | undefined;
            minValue?: number | undefined;
            maxValue?: number | undefined;
            placeholder?: string | undefined;
            weight?: number | undefined;
            scoringRules?: {
                condition: string;
                score: number;
                severity?: FindingSeverity | undefined;
                actionRequired?: boolean | undefined;
                suggestedAction?: string | undefined;
            }[] | undefined;
            showWhen?: string | undefined;
            requiredWhen?: string | undefined;
        }[];
        description?: string | undefined;
    }>, "many">;
    scoringMethod: z.ZodDefault<z.ZodEnum<["WEIGHTED_AVERAGE", "TOTAL_POINTS", "PERCENTAGE"]>>;
    passingScore: z.ZodOptional<z.ZodNumber>;
    actionRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
        condition: z.ZodString;
        actionType: z.ZodEnum<["CREATE_ACTION", "NOTIFY", "ESCALATE"]>;
        actionTemplate: z.ZodOptional<z.ZodString>;
        assignTo: z.ZodOptional<z.ZodString>;
        priority: z.ZodOptional<z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>>;
        dueInDays: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        condition: string;
        actionType: "CREATE_ACTION" | "NOTIFY" | "ESCALATE";
        priority?: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH" | undefined;
        actionTemplate?: string | undefined;
        assignTo?: string | undefined;
        dueInDays?: number | undefined;
    }, {
        condition: string;
        actionType: "CREATE_ACTION" | "NOTIFY" | "ESCALATE";
        priority?: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH" | undefined;
        actionTemplate?: string | undefined;
        assignTo?: string | undefined;
        dueInDays?: number | undefined;
    }>, "many">>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    applicableSiteIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    applicableAssetTypes: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    isActive: boolean;
    description: string;
    category: string;
    frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY" | "ON_DEMAND";
    sections: {
        id: string;
        title: string;
        order: number;
        questions: {
            id: string;
            type: "YES_NO" | "MULTIPLE_CHOICE" | "TEXT" | "NUMBER" | "RATING" | "CHECKLIST" | "PHOTO" | "SIGNATURE";
            required: boolean;
            text: string;
            order: number;
            weight: number;
            scoringRules: {
                condition: string;
                score: number;
                actionRequired: boolean;
                severity?: FindingSeverity | undefined;
                suggestedAction?: string | undefined;
            }[];
            options?: string[] | undefined;
            minValue?: number | undefined;
            maxValue?: number | undefined;
            placeholder?: string | undefined;
            showWhen?: string | undefined;
            requiredWhen?: string | undefined;
        }[];
        description?: string | undefined;
    }[];
    scoringMethod: "WEIGHTED_AVERAGE" | "TOTAL_POINTS" | "PERCENTAGE";
    actionRules: {
        condition: string;
        actionType: "CREATE_ACTION" | "NOTIFY" | "ESCALATE";
        priority?: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH" | undefined;
        actionTemplate?: string | undefined;
        assignTo?: string | undefined;
        dueInDays?: number | undefined;
    }[];
    applicableSiteIds: string[];
    applicableAssetTypes: string[];
    estimatedDuration?: number | undefined;
    passingScore?: number | undefined;
}, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    description: string;
    category: string;
    frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY" | "ON_DEMAND";
    sections: {
        id: string;
        title: string;
        order: number;
        questions: {
            id: string;
            type: "YES_NO" | "MULTIPLE_CHOICE" | "TEXT" | "NUMBER" | "RATING" | "CHECKLIST" | "PHOTO" | "SIGNATURE";
            text: string;
            order: number;
            options?: string[] | undefined;
            required?: boolean | undefined;
            minValue?: number | undefined;
            maxValue?: number | undefined;
            placeholder?: string | undefined;
            weight?: number | undefined;
            scoringRules?: {
                condition: string;
                score: number;
                severity?: FindingSeverity | undefined;
                actionRequired?: boolean | undefined;
                suggestedAction?: string | undefined;
            }[] | undefined;
            showWhen?: string | undefined;
            requiredWhen?: string | undefined;
        }[];
        description?: string | undefined;
    }[];
    isActive?: boolean | undefined;
    estimatedDuration?: number | undefined;
    scoringMethod?: "WEIGHTED_AVERAGE" | "TOTAL_POINTS" | "PERCENTAGE" | undefined;
    passingScore?: number | undefined;
    actionRules?: {
        condition: string;
        actionType: "CREATE_ACTION" | "NOTIFY" | "ESCALATE";
        priority?: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH" | undefined;
        actionTemplate?: string | undefined;
        assignTo?: string | undefined;
        dueInDays?: number | undefined;
    }[] | undefined;
    applicableSiteIds?: string[] | undefined;
    applicableAssetTypes?: string[] | undefined;
}>;
export declare const InspectionSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    templateId: z.ZodString;
    templateName: z.ZodString;
    status: z.ZodNativeEnum<typeof InspectionStatus>;
    scheduledDate: z.ZodString;
    startedAt: z.ZodOptional<z.ZodString>;
    completedAt: z.ZodOptional<z.ZodString>;
    dueDate: z.ZodOptional<z.ZodString>;
    assignedTo: z.ZodString;
    inspectorIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    siteId: z.ZodString;
    assetId: z.ZodOptional<z.ZodString>;
    location: z.ZodOptional<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
        accuracy: z.ZodOptional<z.ZodNumber>;
        timestamp: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        latitude: number;
        longitude: number;
        timestamp?: string | undefined;
        accuracy?: number | undefined;
    }, {
        latitude: number;
        longitude: number;
        timestamp?: string | undefined;
        accuracy?: number | undefined;
    }>>;
    area: z.ZodOptional<z.ZodString>;
    responses: z.ZodDefault<z.ZodArray<z.ZodObject<{
        questionId: z.ZodString;
        sectionId: z.ZodString;
        answer: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodString, "many">]>>;
        score: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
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
        location: z.ZodOptional<z.ZodObject<{
            latitude: z.ZodNumber;
            longitude: z.ZodNumber;
            accuracy: z.ZodOptional<z.ZodNumber>;
            timestamp: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        }, {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        }>>;
        answeredAt: z.ZodOptional<z.ZodString>;
        answeredBy: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        attachments: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[];
        questionId: string;
        sectionId: string;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        score?: number | undefined;
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
        answeredAt?: string | undefined;
        answeredBy?: string | undefined;
    }, {
        questionId: string;
        sectionId: string;
        attachments?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        score?: number | undefined;
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
        answeredAt?: string | undefined;
        answeredBy?: string | undefined;
    }>, "many">>;
    findings: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        questionId: z.ZodOptional<z.ZodString>;
        sectionId: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        severity: z.ZodNativeEnum<typeof FindingSeverity>;
        category: z.ZodOptional<z.ZodString>;
        location: z.ZodOptional<z.ZodObject<{
            latitude: z.ZodNumber;
            longitude: z.ZodNumber;
            accuracy: z.ZodOptional<z.ZodNumber>;
            timestamp: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        }, {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        }>>;
        photos: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        recommendedActions: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        actionCreated: z.ZodDefault<z.ZodBoolean>;
        actionId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        description: string;
        severity: FindingSeverity;
        photos: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[];
        recommendedActions: string[];
        actionCreated: boolean;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        category?: string | undefined;
        actionId?: string | undefined;
        questionId?: string | undefined;
        sectionId?: string | undefined;
    }, {
        id: string;
        description: string;
        severity: FindingSeverity;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        category?: string | undefined;
        actionId?: string | undefined;
        questionId?: string | undefined;
        sectionId?: string | undefined;
        photos?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
        recommendedActions?: string[] | undefined;
        actionCreated?: boolean | undefined;
    }>, "many">>;
    totalScore: z.ZodOptional<z.ZodNumber>;
    maxPossibleScore: z.ZodOptional<z.ZodNumber>;
    percentageScore: z.ZodOptional<z.ZodNumber>;
    passed: z.ZodOptional<z.ZodBoolean>;
    summary: z.ZodOptional<z.ZodObject<{
        totalQuestions: z.ZodNumber;
        answeredQuestions: z.ZodNumber;
        findingsCount: z.ZodObject<{
            critical: z.ZodNumber;
            major: z.ZodNumber;
            minor: z.ZodNumber;
            observation: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            critical: number;
            major: number;
            minor: number;
            observation: number;
        }, {
            critical: number;
            major: number;
            minor: number;
            observation: number;
        }>;
        actionsCreated: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        totalQuestions: number;
        answeredQuestions: number;
        findingsCount: {
            critical: number;
            major: number;
            minor: number;
            observation: number;
        };
        actionsCreated: number;
    }, {
        totalQuestions: number;
        answeredQuestions: number;
        findingsCount: {
            critical: number;
            major: number;
            minor: number;
            observation: number;
        };
        actionsCreated: number;
    }>>;
    weatherConditions: z.ZodOptional<z.ZodObject<{
        temperature: z.ZodOptional<z.ZodNumber>;
        humidity: z.ZodOptional<z.ZodNumber>;
        windSpeed: z.ZodOptional<z.ZodNumber>;
        conditions: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        conditions?: string | undefined;
        temperature?: number | undefined;
        humidity?: number | undefined;
        windSpeed?: number | undefined;
    }, {
        conditions?: string | undefined;
        temperature?: number | undefined;
        humidity?: number | undefined;
        windSpeed?: number | undefined;
    }>>;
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
    followUpRequired: z.ZodDefault<z.ZodBoolean>;
    followUpDate: z.ZodOptional<z.ZodString>;
    followUpNotes: z.ZodOptional<z.ZodString>;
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
    status: InspectionStatus;
    attachments: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[];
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
    findings: {
        id: string;
        description: string;
        severity: FindingSeverity;
        photos: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[];
        recommendedActions: string[];
        actionCreated: boolean;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        category?: string | undefined;
        actionId?: string | undefined;
        questionId?: string | undefined;
        sectionId?: string | undefined;
    }[];
    templateId: string;
    templateName: string;
    scheduledDate: string;
    inspectorIds: string[];
    responses: {
        attachments: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[];
        questionId: string;
        sectionId: string;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        score?: number | undefined;
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
        answeredAt?: string | undefined;
        answeredBy?: string | undefined;
    }[];
    followUpRequired: boolean;
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        timestamp?: string | undefined;
        accuracy?: number | undefined;
    } | undefined;
    startedAt?: string | undefined;
    completedAt?: string | undefined;
    dueDate?: string | undefined;
    area?: string | undefined;
    totalScore?: number | undefined;
    maxPossibleScore?: number | undefined;
    percentageScore?: number | undefined;
    passed?: boolean | undefined;
    summary?: {
        totalQuestions: number;
        answeredQuestions: number;
        findingsCount: {
            critical: number;
            major: number;
            minor: number;
            observation: number;
        };
        actionsCreated: number;
    } | undefined;
    weatherConditions?: {
        conditions?: string | undefined;
        temperature?: number | undefined;
        humidity?: number | undefined;
        windSpeed?: number | undefined;
    } | undefined;
    followUpDate?: string | undefined;
    followUpNotes?: string | undefined;
}, {
    tenantId: string;
    siteId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    status: InspectionStatus;
    assignedTo: string;
    templateId: string;
    templateName: string;
    scheduledDate: string;
    attachments?: {
        id: string;
        filename: string;
        mimeType: string;
        size: number;
        s3Key: string;
        url?: string | undefined;
    }[] | undefined;
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        timestamp?: string | undefined;
        accuracy?: number | undefined;
    } | undefined;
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
    findings?: {
        id: string;
        description: string;
        severity: FindingSeverity;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        category?: string | undefined;
        actionId?: string | undefined;
        questionId?: string | undefined;
        sectionId?: string | undefined;
        photos?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
        recommendedActions?: string[] | undefined;
        actionCreated?: boolean | undefined;
    }[] | undefined;
    dueDate?: string | undefined;
    inspectorIds?: string[] | undefined;
    area?: string | undefined;
    responses?: {
        questionId: string;
        sectionId: string;
        attachments?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
        location?: {
            latitude: number;
            longitude: number;
            timestamp?: string | undefined;
            accuracy?: number | undefined;
        } | undefined;
        score?: number | undefined;
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
        answeredAt?: string | undefined;
        answeredBy?: string | undefined;
    }[] | undefined;
    totalScore?: number | undefined;
    maxPossibleScore?: number | undefined;
    percentageScore?: number | undefined;
    passed?: boolean | undefined;
    summary?: {
        totalQuestions: number;
        answeredQuestions: number;
        findingsCount: {
            critical: number;
            major: number;
            minor: number;
            observation: number;
        };
        actionsCreated: number;
    } | undefined;
    weatherConditions?: {
        conditions?: string | undefined;
        temperature?: number | undefined;
        humidity?: number | undefined;
        windSpeed?: number | undefined;
    } | undefined;
    followUpRequired?: boolean | undefined;
    followUpDate?: string | undefined;
    followUpNotes?: string | undefined;
}>;
export declare const InspectionEventSchema: z.ZodObject<{
    id: z.ZodString;
    inspectionId: z.ZodString;
    type: z.ZodEnum<["SCHEDULED", "STARTED", "RESPONSE_RECORDED", "FINDING_ADDED", "ACTION_CREATED", "COMPLETED", "OVERDUE"]>;
    data: z.ZodRecord<z.ZodString, z.ZodAny>;
    userId: z.ZodString;
    userName: z.ZodString;
    timestamp: z.ZodString;
}, "strip", z.ZodTypeAny, {
    userId: string;
    id: string;
    type: "OVERDUE" | "COMPLETED" | "SCHEDULED" | "STARTED" | "RESPONSE_RECORDED" | "FINDING_ADDED" | "ACTION_CREATED";
    timestamp: string;
    userName: string;
    data: Record<string, any>;
    inspectionId: string;
}, {
    userId: string;
    id: string;
    type: "OVERDUE" | "COMPLETED" | "SCHEDULED" | "STARTED" | "RESPONSE_RECORDED" | "FINDING_ADDED" | "ACTION_CREATED";
    timestamp: string;
    userName: string;
    data: Record<string, any>;
    inspectionId: string;
}>;
export declare const InspectionScheduleSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    templateId: z.ZodString;
    templateName: z.ZodString;
    siteId: z.ZodString;
    assetId: z.ZodOptional<z.ZodString>;
    frequency: z.ZodEnum<["DAILY", "WEEKLY", "MONTHLY", "QUARTERLY", "YEARLY"]>;
    interval: z.ZodDefault<z.ZodNumber>;
    startDate: z.ZodString;
    endDate: z.ZodOptional<z.ZodString>;
    assignedTo: z.ZodString;
    backupAssigneeIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    nextDueDate: z.ZodString;
    lastInspectionId: z.ZodOptional<z.ZodString>;
    lastInspectionDate: z.ZodOptional<z.ZodString>;
    reminderDays: z.ZodDefault<z.ZodArray<z.ZodNumber, "many">>;
    escalationDays: z.ZodDefault<z.ZodNumber>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    siteId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    isActive: boolean;
    assignedTo: string;
    frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
    interval: number;
    startDate: string;
    templateId: string;
    templateName: string;
    backupAssigneeIds: string[];
    nextDueDate: string;
    reminderDays: number[];
    escalationDays: number;
    assetId?: string | undefined;
    endDate?: string | undefined;
    lastInspectionId?: string | undefined;
    lastInspectionDate?: string | undefined;
}, {
    tenantId: string;
    siteId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    assignedTo: string;
    frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
    startDate: string;
    templateId: string;
    templateName: string;
    nextDueDate: string;
    isActive?: boolean | undefined;
    assetId?: string | undefined;
    interval?: number | undefined;
    endDate?: string | undefined;
    backupAssigneeIds?: string[] | undefined;
    lastInspectionId?: string | undefined;
    lastInspectionDate?: string | undefined;
    reminderDays?: number[] | undefined;
    escalationDays?: number | undefined;
}>;
export type InspectionTemplate = z.infer<typeof InspectionTemplateSchema>;
export type Inspection = z.infer<typeof InspectionSchema>;
export type InspectionEvent = z.infer<typeof InspectionEventSchema>;
export type InspectionSchedule = z.infer<typeof InspectionScheduleSchema>;
//# sourceMappingURL=inspection.d.ts.map