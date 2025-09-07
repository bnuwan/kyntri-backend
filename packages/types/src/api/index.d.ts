import { z } from 'zod';
export declare const ApiResponseSchema: z.ZodObject<{
    success: z.ZodBoolean;
    data: z.ZodOptional<z.ZodAny>;
    error: z.ZodOptional<z.ZodObject<{
        code: z.ZodString;
        message: z.ZodString;
        details: z.ZodOptional<z.ZodAny>;
    }, "strip", z.ZodTypeAny, {
        message: string;
        code: string;
        details?: any;
    }, {
        message: string;
        code: string;
        details?: any;
    }>>;
    pagination: z.ZodOptional<z.ZodObject<{
        page: z.ZodNumber;
        limit: z.ZodNumber;
        total: z.ZodNumber;
        pages: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        page: number;
        limit: number;
        total: number;
        pages: number;
    }, {
        page: number;
        limit: number;
        total: number;
        pages: number;
    }>>;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    data?: any;
    error?: {
        message: string;
        code: string;
        details?: any;
    } | undefined;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    } | undefined;
}, {
    success: boolean;
    data?: any;
    error?: {
        message: string;
        code: string;
        details?: any;
    } | undefined;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    } | undefined;
}>;
export declare const ApiErrorSchema: z.ZodObject<{
    type: z.ZodString;
    title: z.ZodString;
    status: z.ZodNumber;
    detail: z.ZodString;
    instance: z.ZodOptional<z.ZodString>;
    traceId: z.ZodOptional<z.ZodString>;
    errors: z.ZodOptional<z.ZodArray<z.ZodObject<{
        field: z.ZodString;
        message: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        message: string;
        field: string;
    }, {
        message: string;
        field: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: string;
    status: number;
    title: string;
    detail: string;
    instance?: string | undefined;
    traceId?: string | undefined;
    errors?: {
        message: string;
        field: string;
    }[] | undefined;
}, {
    type: string;
    status: number;
    title: string;
    detail: string;
    instance?: string | undefined;
    traceId?: string | undefined;
    errors?: {
        message: string;
        field: string;
    }[] | undefined;
}>;
export declare const PaginationQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    sortBy?: string | undefined;
}, {
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}>;
export declare const DateRangeQuerySchema: z.ZodObject<{
    from: z.ZodOptional<z.ZodString>;
    to: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    from?: string | undefined;
    to?: string | undefined;
}, {
    from?: string | undefined;
    to?: string | undefined;
}>;
export declare const SearchQuerySchema: z.ZodObject<{
    q: z.ZodOptional<z.ZodString>;
    filters: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodString, "many">]>>>;
} & {
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    sortBy?: string | undefined;
    q?: string | undefined;
    filters?: Record<string, string | string[]> | undefined;
}, {
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
    q?: string | undefined;
    filters?: Record<string, string | string[]> | undefined;
}>;
export declare const CreateIncidentRequestSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    siteId: z.ZodString;
    assetId: z.ZodOptional<z.ZodString>;
    severity: z.ZodNumber;
    occurredAt: z.ZodString;
    discoveredAt: z.ZodOptional<z.ZodString>;
    location: z.ZodOptional<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
        accuracy: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    }, {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    }>>;
    attachmentIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    customFields: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    siteId: string;
    description: string;
    title: string;
    severity: number;
    occurredAt: string;
    tags: string[];
    customFields: Record<string, any>;
    attachmentIds: string[];
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    } | undefined;
    discoveredAt?: string | undefined;
}, {
    siteId: string;
    description: string;
    title: string;
    severity: number;
    occurredAt: string;
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    } | undefined;
    discoveredAt?: string | undefined;
    tags?: string[] | undefined;
    customFields?: Record<string, any> | undefined;
    attachmentIds?: string[] | undefined;
}>;
export declare const UpdateIncidentRequestSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    siteId: z.ZodOptional<z.ZodString>;
    assetId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    severity: z.ZodOptional<z.ZodNumber>;
    occurredAt: z.ZodOptional<z.ZodString>;
    discoveredAt: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    location: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
        accuracy: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    }, {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    }>>>;
    attachmentIds: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
    tags: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
    customFields: z.ZodOptional<z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, "strip", z.ZodTypeAny, {
    siteId?: string | undefined;
    description?: string | undefined;
    title?: string | undefined;
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    } | undefined;
    severity?: number | undefined;
    occurredAt?: string | undefined;
    discoveredAt?: string | undefined;
    tags?: string[] | undefined;
    customFields?: Record<string, any> | undefined;
    attachmentIds?: string[] | undefined;
}, {
    siteId?: string | undefined;
    description?: string | undefined;
    title?: string | undefined;
    assetId?: string | undefined;
    location?: {
        latitude: number;
        longitude: number;
        accuracy?: number | undefined;
    } | undefined;
    severity?: number | undefined;
    occurredAt?: string | undefined;
    discoveredAt?: string | undefined;
    tags?: string[] | undefined;
    customFields?: Record<string, any> | undefined;
    attachmentIds?: string[] | undefined;
}>;
export declare const IncidentQuerySchema: z.ZodObject<{
    siteId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    severity: z.ZodOptional<z.ZodNumber>;
    assignedTo: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
} & {
    from: z.ZodOptional<z.ZodString>;
    to: z.ZodOptional<z.ZodString>;
} & {
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    siteId?: string | undefined;
    status?: string | undefined;
    severity?: number | undefined;
    assignedTo?: string | undefined;
    category?: string | undefined;
    sortBy?: string | undefined;
    from?: string | undefined;
    to?: string | undefined;
}, {
    siteId?: string | undefined;
    status?: string | undefined;
    severity?: number | undefined;
    assignedTo?: string | undefined;
    category?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
    from?: string | undefined;
    to?: string | undefined;
}>;
export declare const CreateActionRequestSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    type: z.ZodEnum<["CORRECTIVE", "PREVENTIVE", "IMPROVEMENT"]>;
    priority: z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>;
    assignedTo: z.ZodString;
    dueDate: z.ZodString;
    siteId: z.ZodString;
    assetId: z.ZodOptional<z.ZodString>;
    sourceType: z.ZodEnum<["INCIDENT", "INSPECTION", "AUDIT", "OBSERVATION", "MANUAL"]>;
    sourceId: z.ZodOptional<z.ZodString>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    customFields: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    siteId: string;
    type: "CORRECTIVE" | "PREVENTIVE" | "IMPROVEMENT";
    description: string;
    title: string;
    assignedTo: string;
    tags: string[];
    customFields: Record<string, any>;
    priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
    dueDate: string;
    sourceType: "OBSERVATION" | "INCIDENT" | "INSPECTION" | "AUDIT" | "MANUAL";
    assetId?: string | undefined;
    sourceId?: string | undefined;
}, {
    siteId: string;
    type: "CORRECTIVE" | "PREVENTIVE" | "IMPROVEMENT";
    description: string;
    title: string;
    assignedTo: string;
    priority: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH";
    dueDate: string;
    sourceType: "OBSERVATION" | "INCIDENT" | "INSPECTION" | "AUDIT" | "MANUAL";
    assetId?: string | undefined;
    tags?: string[] | undefined;
    customFields?: Record<string, any> | undefined;
    sourceId?: string | undefined;
}>;
export declare const UpdateActionRequestSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodEnum<["CORRECTIVE", "PREVENTIVE", "IMPROVEMENT"]>>;
    priority: z.ZodOptional<z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>>;
    assignedTo: z.ZodOptional<z.ZodString>;
    dueDate: z.ZodOptional<z.ZodString>;
    siteId: z.ZodOptional<z.ZodString>;
    assetId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    sourceType: z.ZodOptional<z.ZodEnum<["INCIDENT", "INSPECTION", "AUDIT", "OBSERVATION", "MANUAL"]>>;
    sourceId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    tags: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
    customFields: z.ZodOptional<z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, "strip", z.ZodTypeAny, {
    siteId?: string | undefined;
    type?: "CORRECTIVE" | "PREVENTIVE" | "IMPROVEMENT" | undefined;
    description?: string | undefined;
    title?: string | undefined;
    assetId?: string | undefined;
    assignedTo?: string | undefined;
    tags?: string[] | undefined;
    customFields?: Record<string, any> | undefined;
    priority?: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH" | undefined;
    dueDate?: string | undefined;
    sourceType?: "OBSERVATION" | "INCIDENT" | "INSPECTION" | "AUDIT" | "MANUAL" | undefined;
    sourceId?: string | undefined;
}, {
    siteId?: string | undefined;
    type?: "CORRECTIVE" | "PREVENTIVE" | "IMPROVEMENT" | undefined;
    description?: string | undefined;
    title?: string | undefined;
    assetId?: string | undefined;
    assignedTo?: string | undefined;
    tags?: string[] | undefined;
    customFields?: Record<string, any> | undefined;
    priority?: "CRITICAL" | "LOW" | "MEDIUM" | "HIGH" | undefined;
    dueDate?: string | undefined;
    sourceType?: "OBSERVATION" | "INCIDENT" | "INSPECTION" | "AUDIT" | "MANUAL" | undefined;
    sourceId?: string | undefined;
}>;
export declare const ActionQuerySchema: z.ZodObject<{
    siteId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodString>;
    priority: z.ZodOptional<z.ZodString>;
    assignedTo: z.ZodOptional<z.ZodString>;
    overdue: z.ZodOptional<z.ZodBoolean>;
} & {
    from: z.ZodOptional<z.ZodString>;
    to: z.ZodOptional<z.ZodString>;
} & {
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    siteId?: string | undefined;
    type?: string | undefined;
    status?: string | undefined;
    assignedTo?: string | undefined;
    priority?: string | undefined;
    sortBy?: string | undefined;
    from?: string | undefined;
    to?: string | undefined;
    overdue?: boolean | undefined;
}, {
    siteId?: string | undefined;
    type?: string | undefined;
    status?: string | undefined;
    assignedTo?: string | undefined;
    priority?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
    from?: string | undefined;
    to?: string | undefined;
    overdue?: boolean | undefined;
}>;
export declare const CreatePermitRequestSchema: z.ZodObject<{
    type: z.ZodEnum<["HOT_WORK", "CONFINED_SPACE", "WORK_AT_HEIGHT", "ELECTRICAL", "EXCAVATION", "LIFTING", "RADIATION"]>;
    title: z.ZodString;
    description: z.ZodString;
    siteId: z.ZodString;
    assetId: z.ZodOptional<z.ZodString>;
    workArea: z.ZodString;
    startDate: z.ZodString;
    endDate: z.ZodString;
    workDescription: z.ZodString;
    permitHolderIds: z.ZodArray<z.ZodString, "many">;
    equipmentRequired: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    contractorCompany: z.ZodOptional<z.ZodString>;
    customFields: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    siteId: string;
    type: "HOT_WORK" | "CONFINED_SPACE" | "WORK_AT_HEIGHT" | "ELECTRICAL" | "EXCAVATION" | "LIFTING" | "RADIATION";
    description: string;
    title: string;
    customFields: Record<string, any>;
    endDate: string;
    workArea: string;
    startDate: string;
    permitHolderIds: string[];
    workDescription: string;
    equipmentRequired: string[];
    assetId?: string | undefined;
    contractorCompany?: string | undefined;
}, {
    siteId: string;
    type: "HOT_WORK" | "CONFINED_SPACE" | "WORK_AT_HEIGHT" | "ELECTRICAL" | "EXCAVATION" | "LIFTING" | "RADIATION";
    description: string;
    title: string;
    endDate: string;
    workArea: string;
    startDate: string;
    permitHolderIds: string[];
    workDescription: string;
    assetId?: string | undefined;
    customFields?: Record<string, any> | undefined;
    equipmentRequired?: string[] | undefined;
    contractorCompany?: string | undefined;
}>;
export declare const UpdatePermitRequestSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodEnum<["HOT_WORK", "CONFINED_SPACE", "WORK_AT_HEIGHT", "ELECTRICAL", "EXCAVATION", "LIFTING", "RADIATION"]>>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    siteId: z.ZodOptional<z.ZodString>;
    assetId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    workArea: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    workDescription: z.ZodOptional<z.ZodString>;
    permitHolderIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    equipmentRequired: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
    contractorCompany: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    customFields: z.ZodOptional<z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, "strip", z.ZodTypeAny, {
    siteId?: string | undefined;
    type?: "HOT_WORK" | "CONFINED_SPACE" | "WORK_AT_HEIGHT" | "ELECTRICAL" | "EXCAVATION" | "LIFTING" | "RADIATION" | undefined;
    description?: string | undefined;
    title?: string | undefined;
    assetId?: string | undefined;
    customFields?: Record<string, any> | undefined;
    endDate?: string | undefined;
    workArea?: string | undefined;
    startDate?: string | undefined;
    permitHolderIds?: string[] | undefined;
    workDescription?: string | undefined;
    equipmentRequired?: string[] | undefined;
    contractorCompany?: string | undefined;
}, {
    siteId?: string | undefined;
    type?: "HOT_WORK" | "CONFINED_SPACE" | "WORK_AT_HEIGHT" | "ELECTRICAL" | "EXCAVATION" | "LIFTING" | "RADIATION" | undefined;
    description?: string | undefined;
    title?: string | undefined;
    assetId?: string | undefined;
    customFields?: Record<string, any> | undefined;
    endDate?: string | undefined;
    workArea?: string | undefined;
    startDate?: string | undefined;
    permitHolderIds?: string[] | undefined;
    workDescription?: string | undefined;
    equipmentRequired?: string[] | undefined;
    contractorCompany?: string | undefined;
}>;
export declare const PermitQuerySchema: z.ZodObject<{
    siteId: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    permitHolder: z.ZodOptional<z.ZodString>;
    active: z.ZodOptional<z.ZodBoolean>;
} & {
    from: z.ZodOptional<z.ZodString>;
    to: z.ZodOptional<z.ZodString>;
} & {
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    siteId?: string | undefined;
    type?: string | undefined;
    status?: string | undefined;
    sortBy?: string | undefined;
    from?: string | undefined;
    to?: string | undefined;
    permitHolder?: string | undefined;
    active?: boolean | undefined;
}, {
    siteId?: string | undefined;
    type?: string | undefined;
    status?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
    from?: string | undefined;
    to?: string | undefined;
    permitHolder?: string | undefined;
    active?: boolean | undefined;
}>;
export declare const CreateInspectionRunRequestSchema: z.ZodObject<{
    templateId: z.ZodString;
    siteId: z.ZodString;
    assetId: z.ZodOptional<z.ZodString>;
    scheduledDate: z.ZodOptional<z.ZodString>;
    inspectorIds: z.ZodArray<z.ZodString, "many">;
    area: z.ZodOptional<z.ZodString>;
    customFields: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    siteId: string;
    customFields: Record<string, any>;
    templateId: string;
    inspectorIds: string[];
    assetId?: string | undefined;
    scheduledDate?: string | undefined;
    area?: string | undefined;
}, {
    siteId: string;
    templateId: string;
    inspectorIds: string[];
    assetId?: string | undefined;
    customFields?: Record<string, any> | undefined;
    scheduledDate?: string | undefined;
    area?: string | undefined;
}>;
export declare const UpdateInspectionResponseSchema: z.ZodObject<{
    responses: z.ZodArray<z.ZodObject<{
        questionId: z.ZodString;
        sectionId: z.ZodString;
        answer: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodString, "many">]>>;
        notes: z.ZodOptional<z.ZodString>;
        attachmentIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        questionId: string;
        sectionId: string;
        attachmentIds: string[];
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
    }, {
        questionId: string;
        sectionId: string;
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
        attachmentIds?: string[] | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    responses: {
        questionId: string;
        sectionId: string;
        attachmentIds: string[];
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
    }[];
}, {
    responses: {
        questionId: string;
        sectionId: string;
        answer?: string | number | boolean | string[] | undefined;
        notes?: string | undefined;
        attachmentIds?: string[] | undefined;
    }[];
}>;
export declare const InspectionQuerySchema: z.ZodObject<{
    templateId: z.ZodOptional<z.ZodString>;
    siteId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    assignedTo: z.ZodOptional<z.ZodString>;
    overdue: z.ZodOptional<z.ZodBoolean>;
} & {
    from: z.ZodOptional<z.ZodString>;
    to: z.ZodOptional<z.ZodString>;
} & {
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    siteId?: string | undefined;
    status?: string | undefined;
    assignedTo?: string | undefined;
    templateId?: string | undefined;
    sortBy?: string | undefined;
    from?: string | undefined;
    to?: string | undefined;
    overdue?: boolean | undefined;
}, {
    siteId?: string | undefined;
    status?: string | undefined;
    assignedTo?: string | undefined;
    templateId?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
    from?: string | undefined;
    to?: string | undefined;
    overdue?: boolean | undefined;
}>;
export declare const PresignedUrlRequestSchema: z.ZodObject<{
    filename: z.ZodString;
    contentType: z.ZodString;
    size: z.ZodNumber;
    entityType: z.ZodOptional<z.ZodString>;
    entityId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    filename: string;
    size: number;
    contentType: string;
    entityType?: string | undefined;
    entityId?: string | undefined;
}, {
    filename: string;
    size: number;
    contentType: string;
    entityType?: string | undefined;
    entityId?: string | undefined;
}>;
export declare const PresignedUrlResponseSchema: z.ZodObject<{
    uploadUrl: z.ZodString;
    downloadUrl: z.ZodString;
    key: z.ZodString;
    attachmentId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    key: string;
    uploadUrl: string;
    downloadUrl: string;
    attachmentId: string;
}, {
    key: string;
    uploadUrl: string;
    downloadUrl: string;
    attachmentId: string;
}>;
export type ApiResponse<T = any> = z.infer<typeof ApiResponseSchema> & {
    data?: T;
};
export type ApiError = z.infer<typeof ApiErrorSchema>;
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;
export type DateRangeQuery = z.infer<typeof DateRangeQuerySchema>;
export type SearchQuery = z.infer<typeof SearchQuerySchema>;
export type CreateIncidentRequest = z.infer<typeof CreateIncidentRequestSchema>;
export type UpdateIncidentRequest = z.infer<typeof UpdateIncidentRequestSchema>;
export type IncidentQuery = z.infer<typeof IncidentQuerySchema>;
export type CreateActionRequest = z.infer<typeof CreateActionRequestSchema>;
export type UpdateActionRequest = z.infer<typeof UpdateActionRequestSchema>;
export type ActionQuery = z.infer<typeof ActionQuerySchema>;
export type CreatePermitRequest = z.infer<typeof CreatePermitRequestSchema>;
export type UpdatePermitRequest = z.infer<typeof UpdatePermitRequestSchema>;
export type PermitQuery = z.infer<typeof PermitQuerySchema>;
export type CreateInspectionRunRequest = z.infer<typeof CreateInspectionRunRequestSchema>;
export type UpdateInspectionResponse = z.infer<typeof UpdateInspectionResponseSchema>;
export type InspectionQuery = z.infer<typeof InspectionQuerySchema>;
export type PresignedUrlRequest = z.infer<typeof PresignedUrlRequestSchema>;
export type PresignedUrlResponse = z.infer<typeof PresignedUrlResponseSchema>;
//# sourceMappingURL=index.d.ts.map