import { z } from 'zod';
import { PermitType, PermitStatus } from '../enums';
export declare const PermitSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    number: z.ZodString;
    type: z.ZodNativeEnum<typeof PermitType>;
    status: z.ZodNativeEnum<typeof PermitStatus>;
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
    workArea: z.ZodString;
    startDate: z.ZodString;
    endDate: z.ZodString;
    duration: z.ZodNumber;
    requestedBy: z.ZodString;
    requestedAt: z.ZodString;
    permitHolderIds: z.ZodArray<z.ZodString, "many">;
    supervisorId: z.ZodOptional<z.ZodString>;
    safetyOfficerId: z.ZodOptional<z.ZodString>;
    workDescription: z.ZodString;
    equipmentRequired: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    contractorCompany: z.ZodOptional<z.ZodString>;
    hazards: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        category: z.ZodString;
        description: z.ZodString;
        riskLevel: z.ZodNumber;
        controls: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        id: string;
        description: string;
        category: string;
        riskLevel: number;
        controls: string[];
    }, {
        id: string;
        description: string;
        category: string;
        riskLevel: number;
        controls: string[];
    }>, "many">>;
    overallRiskLevel: z.ZodOptional<z.ZodNumber>;
    isolations: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["ELECTRICAL", "MECHANICAL", "PNEUMATIC", "HYDRAULIC", "THERMAL", "CHEMICAL"]>;
        equipment: z.ZodString;
        isolationPoint: z.ZodString;
        method: z.ZodString;
        lockedBy: z.ZodOptional<z.ZodString>;
        lockedAt: z.ZodOptional<z.ZodString>;
        lockNumber: z.ZodOptional<z.ZodString>;
        verified: z.ZodDefault<z.ZodBoolean>;
        verifiedBy: z.ZodOptional<z.ZodString>;
        verifiedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "ELECTRICAL" | "CHEMICAL" | "MECHANICAL" | "PNEUMATIC" | "HYDRAULIC" | "THERMAL";
        method: string;
        equipment: string;
        isolationPoint: string;
        verified: boolean;
        verifiedAt?: string | undefined;
        verifiedBy?: string | undefined;
        lockedBy?: string | undefined;
        lockedAt?: string | undefined;
        lockNumber?: string | undefined;
    }, {
        id: string;
        type: "ELECTRICAL" | "CHEMICAL" | "MECHANICAL" | "PNEUMATIC" | "HYDRAULIC" | "THERMAL";
        method: string;
        equipment: string;
        isolationPoint: string;
        verifiedAt?: string | undefined;
        verifiedBy?: string | undefined;
        lockedBy?: string | undefined;
        lockedAt?: string | undefined;
        lockNumber?: string | undefined;
        verified?: boolean | undefined;
    }>, "many">>;
    gasTests: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        testType: z.ZodEnum<["OXYGEN", "LEL", "H2S", "CO", "TOXIC"]>;
        reading: z.ZodNumber;
        units: z.ZodString;
        acceptableRange: z.ZodString;
        isAcceptable: z.ZodBoolean;
        testedBy: z.ZodString;
        testedAt: z.ZodString;
        equipment: z.ZodString;
        calibrationDate: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        equipment: string;
        testType: "OXYGEN" | "LEL" | "H2S" | "CO" | "TOXIC";
        reading: number;
        units: string;
        acceptableRange: string;
        isAcceptable: boolean;
        testedBy: string;
        testedAt: string;
        calibrationDate?: string | undefined;
    }, {
        id: string;
        equipment: string;
        testType: "OXYGEN" | "LEL" | "H2S" | "CO" | "TOXIC";
        reading: number;
        units: string;
        acceptableRange: string;
        isAcceptable: boolean;
        testedBy: string;
        testedAt: string;
        calibrationDate?: string | undefined;
    }>, "many">>;
    approvals: z.ZodDefault<z.ZodArray<z.ZodObject<{
        role: z.ZodEnum<["OPERATIONS", "SAFETY", "MAINTENANCE", "ENVIRONMENTAL", "SECURITY"]>;
        approver: z.ZodString;
        approvedAt: z.ZodOptional<z.ZodString>;
        signature: z.ZodOptional<z.ZodString>;
        conditions: z.ZodOptional<z.ZodString>;
        comments: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        role: "SAFETY" | "OPERATIONS" | "MAINTENANCE" | "ENVIRONMENTAL" | "SECURITY";
        approver: string;
        comments?: string | undefined;
        approvedAt?: string | undefined;
        signature?: string | undefined;
        conditions?: string | undefined;
    }, {
        role: "SAFETY" | "OPERATIONS" | "MAINTENANCE" | "ENVIRONMENTAL" | "SECURITY";
        approver: string;
        comments?: string | undefined;
        approvedAt?: string | undefined;
        signature?: string | undefined;
        conditions?: string | undefined;
    }>, "many">>;
    specificRequirements: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
    fireWatchRequired: z.ZodOptional<z.ZodBoolean>;
    fireWatcherId: z.ZodOptional<z.ZodString>;
    hotWorkChecklist: z.ZodOptional<z.ZodArray<z.ZodObject<{
        item: z.ZodString;
        checked: z.ZodBoolean;
        checkedBy: z.ZodOptional<z.ZodString>;
        checkedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
    }, {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
    }>, "many">>;
    entryAttendantId: z.ZodOptional<z.ZodString>;
    atmosphereMonitoring: z.ZodOptional<z.ZodObject<{
        continuous: z.ZodBoolean;
        frequency: z.ZodOptional<z.ZodNumber>;
        lastTest: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        continuous: boolean;
        frequency?: number | undefined;
        lastTest?: string | undefined;
    }, {
        continuous: boolean;
        frequency?: number | undefined;
        lastTest?: string | undefined;
    }>>;
    conflictingPermits: z.ZodDefault<z.ZodArray<z.ZodObject<{
        permitId: z.ZodString;
        permitNumber: z.ZodString;
        conflictType: z.ZodString;
        mitigation: z.ZodOptional<z.ZodString>;
        overrideReason: z.ZodOptional<z.ZodString>;
        overriddenBy: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        permitId: string;
        permitNumber: string;
        conflictType: string;
        mitigation?: string | undefined;
        overrideReason?: string | undefined;
        overriddenBy?: string | undefined;
    }, {
        permitId: string;
        permitNumber: string;
        conflictType: string;
        mitigation?: string | undefined;
        overrideReason?: string | undefined;
        overriddenBy?: string | undefined;
    }>, "many">>;
    extensions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        requestedBy: z.ZodString;
        requestedAt: z.ZodString;
        approvedBy: z.ZodOptional<z.ZodString>;
        approvedAt: z.ZodOptional<z.ZodString>;
        newEndDate: z.ZodString;
        reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        requestedBy: string;
        requestedAt: string;
        newEndDate: string;
        reason: string;
        approvedAt?: string | undefined;
        approvedBy?: string | undefined;
    }, {
        id: string;
        requestedBy: string;
        requestedAt: string;
        newEndDate: string;
        reason: string;
        approvedAt?: string | undefined;
        approvedBy?: string | undefined;
    }>, "many">>;
    suspensions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        suspendedBy: z.ZodString;
        suspendedAt: z.ZodString;
        resumedBy: z.ZodOptional<z.ZodString>;
        resumedAt: z.ZodOptional<z.ZodString>;
        reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        reason: string;
        suspendedBy: string;
        suspendedAt: string;
        resumedBy?: string | undefined;
        resumedAt?: string | undefined;
    }, {
        id: string;
        reason: string;
        suspendedBy: string;
        suspendedAt: string;
        resumedBy?: string | undefined;
        resumedAt?: string | undefined;
    }>, "many">>;
    handbackBy: z.ZodOptional<z.ZodString>;
    handbackAt: z.ZodOptional<z.ZodString>;
    handbackComments: z.ZodOptional<z.ZodString>;
    handbackChecklist: z.ZodOptional<z.ZodArray<z.ZodObject<{
        item: z.ZodString;
        checked: z.ZodBoolean;
        checkedBy: z.ZodOptional<z.ZodString>;
        checkedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
    }, {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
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
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    customFields: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    number: string;
    tenantId: string;
    siteId: string;
    duration: number;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: PermitType;
    status: PermitStatus;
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
    endDate: string;
    workArea: string;
    startDate: string;
    requestedBy: string;
    requestedAt: string;
    permitHolderIds: string[];
    workDescription: string;
    equipmentRequired: string[];
    hazards: {
        id: string;
        description: string;
        category: string;
        riskLevel: number;
        controls: string[];
    }[];
    isolations: {
        id: string;
        type: "ELECTRICAL" | "CHEMICAL" | "MECHANICAL" | "PNEUMATIC" | "HYDRAULIC" | "THERMAL";
        method: string;
        equipment: string;
        isolationPoint: string;
        verified: boolean;
        verifiedAt?: string | undefined;
        verifiedBy?: string | undefined;
        lockedBy?: string | undefined;
        lockedAt?: string | undefined;
        lockNumber?: string | undefined;
    }[];
    gasTests: {
        id: string;
        equipment: string;
        testType: "OXYGEN" | "LEL" | "H2S" | "CO" | "TOXIC";
        reading: number;
        units: string;
        acceptableRange: string;
        isAcceptable: boolean;
        testedBy: string;
        testedAt: string;
        calibrationDate?: string | undefined;
    }[];
    approvals: {
        role: "SAFETY" | "OPERATIONS" | "MAINTENANCE" | "ENVIRONMENTAL" | "SECURITY";
        approver: string;
        comments?: string | undefined;
        approvedAt?: string | undefined;
        signature?: string | undefined;
        conditions?: string | undefined;
    }[];
    specificRequirements: Record<string, any>;
    conflictingPermits: {
        permitId: string;
        permitNumber: string;
        conflictType: string;
        mitigation?: string | undefined;
        overrideReason?: string | undefined;
        overriddenBy?: string | undefined;
    }[];
    extensions: {
        id: string;
        requestedBy: string;
        requestedAt: string;
        newEndDate: string;
        reason: string;
        approvedAt?: string | undefined;
        approvedBy?: string | undefined;
    }[];
    suspensions: {
        id: string;
        reason: string;
        suspendedBy: string;
        suspendedAt: string;
        resumedBy?: string | undefined;
        resumedAt?: string | undefined;
    }[];
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        timestamp?: string | undefined;
        accuracy?: number | undefined;
    } | undefined;
    supervisorId?: string | undefined;
    safetyOfficerId?: string | undefined;
    contractorCompany?: string | undefined;
    overallRiskLevel?: number | undefined;
    fireWatchRequired?: boolean | undefined;
    fireWatcherId?: string | undefined;
    hotWorkChecklist?: {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
    }[] | undefined;
    entryAttendantId?: string | undefined;
    atmosphereMonitoring?: {
        continuous: boolean;
        frequency?: number | undefined;
        lastTest?: string | undefined;
    } | undefined;
    handbackBy?: string | undefined;
    handbackAt?: string | undefined;
    handbackComments?: string | undefined;
    handbackChecklist?: {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
    }[] | undefined;
}, {
    number: string;
    tenantId: string;
    siteId: string;
    duration: number;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: PermitType;
    status: PermitStatus;
    description: string;
    title: string;
    endDate: string;
    workArea: string;
    startDate: string;
    requestedBy: string;
    requestedAt: string;
    permitHolderIds: string[];
    workDescription: string;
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
    supervisorId?: string | undefined;
    safetyOfficerId?: string | undefined;
    equipmentRequired?: string[] | undefined;
    contractorCompany?: string | undefined;
    hazards?: {
        id: string;
        description: string;
        category: string;
        riskLevel: number;
        controls: string[];
    }[] | undefined;
    overallRiskLevel?: number | undefined;
    isolations?: {
        id: string;
        type: "ELECTRICAL" | "CHEMICAL" | "MECHANICAL" | "PNEUMATIC" | "HYDRAULIC" | "THERMAL";
        method: string;
        equipment: string;
        isolationPoint: string;
        verifiedAt?: string | undefined;
        verifiedBy?: string | undefined;
        lockedBy?: string | undefined;
        lockedAt?: string | undefined;
        lockNumber?: string | undefined;
        verified?: boolean | undefined;
    }[] | undefined;
    gasTests?: {
        id: string;
        equipment: string;
        testType: "OXYGEN" | "LEL" | "H2S" | "CO" | "TOXIC";
        reading: number;
        units: string;
        acceptableRange: string;
        isAcceptable: boolean;
        testedBy: string;
        testedAt: string;
        calibrationDate?: string | undefined;
    }[] | undefined;
    approvals?: {
        role: "SAFETY" | "OPERATIONS" | "MAINTENANCE" | "ENVIRONMENTAL" | "SECURITY";
        approver: string;
        comments?: string | undefined;
        approvedAt?: string | undefined;
        signature?: string | undefined;
        conditions?: string | undefined;
    }[] | undefined;
    specificRequirements?: Record<string, any> | undefined;
    fireWatchRequired?: boolean | undefined;
    fireWatcherId?: string | undefined;
    hotWorkChecklist?: {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
    }[] | undefined;
    entryAttendantId?: string | undefined;
    atmosphereMonitoring?: {
        continuous: boolean;
        frequency?: number | undefined;
        lastTest?: string | undefined;
    } | undefined;
    conflictingPermits?: {
        permitId: string;
        permitNumber: string;
        conflictType: string;
        mitigation?: string | undefined;
        overrideReason?: string | undefined;
        overriddenBy?: string | undefined;
    }[] | undefined;
    extensions?: {
        id: string;
        requestedBy: string;
        requestedAt: string;
        newEndDate: string;
        reason: string;
        approvedAt?: string | undefined;
        approvedBy?: string | undefined;
    }[] | undefined;
    suspensions?: {
        id: string;
        reason: string;
        suspendedBy: string;
        suspendedAt: string;
        resumedBy?: string | undefined;
        resumedAt?: string | undefined;
    }[] | undefined;
    handbackBy?: string | undefined;
    handbackAt?: string | undefined;
    handbackComments?: string | undefined;
    handbackChecklist?: {
        item: string;
        checked: boolean;
        checkedBy?: string | undefined;
        checkedAt?: string | undefined;
    }[] | undefined;
}>;
export declare const PermitEventSchema: z.ZodObject<{
    id: z.ZodString;
    permitId: z.ZodString;
    type: z.ZodEnum<["REQUESTED", "RISK_ASSESSED", "ISOLATION_SET", "GAS_TEST_RECORDED", "APPROVED", "ACTIVATED", "SUSPENDED", "RESUMED", "EXTENDED", "HANDED_BACK", "CLOSED", "CANCELLED"]>;
    data: z.ZodRecord<z.ZodString, z.ZodAny>;
    userId: z.ZodString;
    userName: z.ZodString;
    timestamp: z.ZodString;
}, "strip", z.ZodTypeAny, {
    userId: string;
    id: string;
    type: "CLOSED" | "REQUESTED" | "RISK_ASSESSED" | "APPROVED" | "SUSPENDED" | "CANCELLED" | "ISOLATION_SET" | "GAS_TEST_RECORDED" | "ACTIVATED" | "RESUMED" | "EXTENDED" | "HANDED_BACK";
    timestamp: string;
    userName: string;
    data: Record<string, any>;
    permitId: string;
}, {
    userId: string;
    id: string;
    type: "CLOSED" | "REQUESTED" | "RISK_ASSESSED" | "APPROVED" | "SUSPENDED" | "CANCELLED" | "ISOLATION_SET" | "GAS_TEST_RECORDED" | "ACTIVATED" | "RESUMED" | "EXTENDED" | "HANDED_BACK";
    timestamp: string;
    userName: string;
    data: Record<string, any>;
    permitId: string;
}>;
export declare const PermitTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    tenantId: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    createdBy: z.ZodString;
    updatedBy: z.ZodString;
} & {
    name: z.ZodString;
    type: z.ZodNativeEnum<typeof PermitType>;
    description: z.ZodString;
    standardHazards: z.ZodDefault<z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        description: z.ZodString;
        defaultRiskLevel: z.ZodNumber;
        suggestedControls: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        description: string;
        category: string;
        defaultRiskLevel: number;
        suggestedControls: string[];
    }, {
        description: string;
        category: string;
        defaultRiskLevel: number;
        suggestedControls: string[];
    }>, "many">>;
    requiredFields: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    checklist: z.ZodDefault<z.ZodArray<z.ZodObject<{
        section: z.ZodString;
        items: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            text: z.ZodString;
            required: z.ZodDefault<z.ZodBoolean>;
            applicableWhen: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            required: boolean;
            text: string;
            applicableWhen?: string | undefined;
        }, {
            id: string;
            text: string;
            required?: boolean | undefined;
            applicableWhen?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        section: string;
        items: {
            id: string;
            required: boolean;
            text: string;
            applicableWhen?: string | undefined;
        }[];
    }, {
        section: string;
        items: {
            id: string;
            text: string;
            required?: boolean | undefined;
            applicableWhen?: string | undefined;
        }[];
    }>, "many">>;
    approvalWorkflow: z.ZodDefault<z.ZodArray<z.ZodObject<{
        stage: z.ZodNumber;
        role: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
        parallel: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        role: string;
        required: boolean;
        stage: number;
        parallel: boolean;
    }, {
        role: string;
        stage: number;
        required?: boolean | undefined;
        parallel?: boolean | undefined;
    }>, "many">>;
    defaultDuration: z.ZodDefault<z.ZodNumber>;
    maxDuration: z.ZodDefault<z.ZodNumber>;
    gasTestingRequired: z.ZodDefault<z.ZodBoolean>;
    fireWatchRequired: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: PermitType;
    isActive: boolean;
    description: string;
    checklist: {
        section: string;
        items: {
            id: string;
            required: boolean;
            text: string;
            applicableWhen?: string | undefined;
        }[];
    }[];
    fireWatchRequired: boolean;
    standardHazards: {
        description: string;
        category: string;
        defaultRiskLevel: number;
        suggestedControls: string[];
    }[];
    requiredFields: string[];
    approvalWorkflow: {
        role: string;
        required: boolean;
        stage: number;
        parallel: boolean;
    }[];
    defaultDuration: number;
    maxDuration: number;
    gasTestingRequired: boolean;
}, {
    tenantId: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    type: PermitType;
    description: string;
    isActive?: boolean | undefined;
    checklist?: {
        section: string;
        items: {
            id: string;
            text: string;
            required?: boolean | undefined;
            applicableWhen?: string | undefined;
        }[];
    }[] | undefined;
    fireWatchRequired?: boolean | undefined;
    standardHazards?: {
        description: string;
        category: string;
        defaultRiskLevel: number;
        suggestedControls: string[];
    }[] | undefined;
    requiredFields?: string[] | undefined;
    approvalWorkflow?: {
        role: string;
        stage: number;
        required?: boolean | undefined;
        parallel?: boolean | undefined;
    }[] | undefined;
    defaultDuration?: number | undefined;
    maxDuration?: number | undefined;
    gasTestingRequired?: boolean | undefined;
}>;
export type Permit = z.infer<typeof PermitSchema>;
export type PermitEvent = z.infer<typeof PermitEventSchema>;
export type PermitTemplate = z.infer<typeof PermitTemplateSchema>;
//# sourceMappingURL=permit.d.ts.map