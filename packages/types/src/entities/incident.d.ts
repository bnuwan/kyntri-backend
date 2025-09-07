import { z } from 'zod';
import { IncidentSeverity, IncidentStatus, HazardCategory } from '../enums';
export declare const IncidentSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    title: z.ZodString;
    description: z.ZodString;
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
    severity: z.ZodNativeEnum<typeof IncidentSeverity>;
    status: z.ZodNativeEnum<typeof IncidentStatus>;
    reportedBy: z.ZodString;
    reportedAt: z.ZodString;
    occurredAt: z.ZodString;
    discoveredAt: z.ZodOptional<z.ZodString>;
    assignedTo: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodNativeEnum<typeof HazardCategory>>;
    subcategory: z.ZodOptional<z.ZodString>;
    potentialSeverity: z.ZodOptional<z.ZodNativeEnum<typeof IncidentSeverity>>;
    injured: z.ZodDefault<z.ZodArray<z.ZodObject<{
        personId: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        role: z.ZodString;
        injuryType: z.ZodString;
        bodyPart: z.ZodString;
        treatmentRequired: z.ZodBoolean;
        hospitalizedDays: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        role: string;
        injuryType: string;
        bodyPart: string;
        treatmentRequired: boolean;
        personId?: string | undefined;
        hospitalizedDays?: number | undefined;
    }, {
        name: string;
        role: string;
        injuryType: string;
        bodyPart: string;
        treatmentRequired: boolean;
        personId?: string | undefined;
        hospitalizedDays?: number | undefined;
    }>, "many">>;
    witnesses: z.ZodDefault<z.ZodArray<z.ZodObject<{
        personId: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        contactInfo: z.ZodString;
        statement: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        contactInfo: string;
        personId?: string | undefined;
        statement?: string | undefined;
    }, {
        name: string;
        contactInfo: string;
        personId?: string | undefined;
        statement?: string | undefined;
    }>, "many">>;
    investigationStartedAt: z.ZodOptional<z.ZodString>;
    investigationCompletedAt: z.ZodOptional<z.ZodString>;
    rootCause: z.ZodOptional<z.ZodString>;
    contributingFactors: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    reportableToAuthorities: z.ZodDefault<z.ZodBoolean>;
    authoritiesNotifiedAt: z.ZodOptional<z.ZodString>;
    regulatoryReference: z.ZodOptional<z.ZodString>;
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
    status: IncidentStatus;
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
    severity: IncidentSeverity;
    reportedBy: string;
    reportedAt: string;
    occurredAt: string;
    injured: {
        name: string;
        role: string;
        injuryType: string;
        bodyPart: string;
        treatmentRequired: boolean;
        personId?: string | undefined;
        hospitalizedDays?: number | undefined;
    }[];
    witnesses: {
        name: string;
        contactInfo: string;
        personId?: string | undefined;
        statement?: string | undefined;
    }[];
    contributingFactors: string[];
    reportableToAuthorities: boolean;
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
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        timestamp?: string | undefined;
        accuracy?: number | undefined;
    } | undefined;
    discoveredAt?: string | undefined;
    assignedTo?: string | undefined;
    category?: HazardCategory | undefined;
    subcategory?: string | undefined;
    potentialSeverity?: IncidentSeverity | undefined;
    investigationStartedAt?: string | undefined;
    investigationCompletedAt?: string | undefined;
    rootCause?: string | undefined;
    authoritiesNotifiedAt?: string | undefined;
    regulatoryReference?: string | undefined;
}, {
    tenantId: string;
    siteId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    status: IncidentStatus;
    description: string;
    title: string;
    severity: IncidentSeverity;
    reportedBy: string;
    reportedAt: string;
    occurredAt: string;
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
    discoveredAt?: string | undefined;
    assignedTo?: string | undefined;
    category?: HazardCategory | undefined;
    subcategory?: string | undefined;
    potentialSeverity?: IncidentSeverity | undefined;
    injured?: {
        name: string;
        role: string;
        injuryType: string;
        bodyPart: string;
        treatmentRequired: boolean;
        personId?: string | undefined;
        hospitalizedDays?: number | undefined;
    }[] | undefined;
    witnesses?: {
        name: string;
        contactInfo: string;
        personId?: string | undefined;
        statement?: string | undefined;
    }[] | undefined;
    investigationStartedAt?: string | undefined;
    investigationCompletedAt?: string | undefined;
    rootCause?: string | undefined;
    contributingFactors?: string[] | undefined;
    reportableToAuthorities?: boolean | undefined;
    authoritiesNotifiedAt?: string | undefined;
    regulatoryReference?: string | undefined;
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
}>;
export declare const IncidentEventSchema: z.ZodObject<{
    id: z.ZodString;
    incidentId: z.ZodString;
    type: z.ZodEnum<["STATUS_CHANGE", "ASSIGNMENT", "COMMENT", "ATTACHMENT", "INVESTIGATION_UPDATE"]>;
    data: z.ZodRecord<z.ZodString, z.ZodAny>;
    userId: z.ZodString;
    userName: z.ZodString;
    timestamp: z.ZodString;
}, "strip", z.ZodTypeAny, {
    userId: string;
    id: string;
    type: "STATUS_CHANGE" | "ASSIGNMENT" | "COMMENT" | "ATTACHMENT" | "INVESTIGATION_UPDATE";
    timestamp: string;
    userName: string;
    incidentId: string;
    data: Record<string, any>;
}, {
    userId: string;
    id: string;
    type: "STATUS_CHANGE" | "ASSIGNMENT" | "COMMENT" | "ATTACHMENT" | "INVESTIGATION_UPDATE";
    timestamp: string;
    userName: string;
    incidentId: string;
    data: Record<string, any>;
}>;
export declare const InvestigationSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    incidentId: z.ZodString;
    methodology: z.ZodEnum<["5_WHY", "FISHBONE", "FAULT_TREE", "TIMELINE", "CUSTOM"]>;
    leadInvestigatorId: z.ZodString;
    teamMemberIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    startedAt: z.ZodString;
    completedAt: z.ZodOptional<z.ZodString>;
    steps: z.ZodDefault<z.ZodArray<z.ZodObject<{
        stepNumber: z.ZodNumber;
        title: z.ZodString;
        description: z.ZodString;
        findings: z.ZodOptional<z.ZodString>;
        evidence: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
        completedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        description: string;
        title: string;
        stepNumber: number;
        evidence: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[];
        completedAt?: string | undefined;
        findings?: string | undefined;
    }, {
        description: string;
        title: string;
        stepNumber: number;
        completedAt?: string | undefined;
        findings?: string | undefined;
        evidence?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
    }>, "many">>;
    rootCauseAnalysis: z.ZodOptional<z.ZodObject<{
        immediateActions: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        rootCauses: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        contributingFactors: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        lessonsLearned: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        contributingFactors: string[];
        immediateActions: string[];
        rootCauses: string[];
        lessonsLearned?: string | undefined;
    }, {
        contributingFactors?: string[] | undefined;
        immediateActions?: string[] | undefined;
        rootCauses?: string[] | undefined;
        lessonsLearned?: string | undefined;
    }>>;
    recommendations: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        description: z.ZodString;
        priority: z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>;
        assignedTo: z.ZodOptional<z.ZodString>;
        dueDate: z.ZodOptional<z.ZodString>;
        implemented: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        description: string;
        priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
        implemented: boolean;
        assignedTo?: string | undefined;
        dueDate?: string | undefined;
    }, {
        id: string;
        description: string;
        priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
        assignedTo?: string | undefined;
        dueDate?: string | undefined;
        implemented?: boolean | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    incidentId: string;
    methodology: "5_WHY" | "FISHBONE" | "FAULT_TREE" | "TIMELINE" | "CUSTOM";
    leadInvestigatorId: string;
    teamMemberIds: string[];
    startedAt: string;
    steps: {
        description: string;
        title: string;
        stepNumber: number;
        evidence: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[];
        completedAt?: string | undefined;
        findings?: string | undefined;
    }[];
    recommendations: {
        id: string;
        description: string;
        priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
        implemented: boolean;
        assignedTo?: string | undefined;
        dueDate?: string | undefined;
    }[];
    completedAt?: string | undefined;
    rootCauseAnalysis?: {
        contributingFactors: string[];
        immediateActions: string[];
        rootCauses: string[];
        lessonsLearned?: string | undefined;
    } | undefined;
}, {
    tenantId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    incidentId: string;
    methodology: "5_WHY" | "FISHBONE" | "FAULT_TREE" | "TIMELINE" | "CUSTOM";
    leadInvestigatorId: string;
    startedAt: string;
    teamMemberIds?: string[] | undefined;
    completedAt?: string | undefined;
    steps?: {
        description: string;
        title: string;
        stepNumber: number;
        completedAt?: string | undefined;
        findings?: string | undefined;
        evidence?: {
            id: string;
            filename: string;
            mimeType: string;
            size: number;
            s3Key: string;
            url?: string | undefined;
        }[] | undefined;
    }[] | undefined;
    rootCauseAnalysis?: {
        contributingFactors?: string[] | undefined;
        immediateActions?: string[] | undefined;
        rootCauses?: string[] | undefined;
        lessonsLearned?: string | undefined;
    } | undefined;
    recommendations?: {
        id: string;
        description: string;
        priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
        assignedTo?: string | undefined;
        dueDate?: string | undefined;
        implemented?: boolean | undefined;
    }[] | undefined;
}>;
export type Incident = z.infer<typeof IncidentSchema>;
export type IncidentEvent = z.infer<typeof IncidentEventSchema>;
export type Investigation = z.infer<typeof InvestigationSchema>;
//# sourceMappingURL=incident.d.ts.map