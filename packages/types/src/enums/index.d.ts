export declare enum UserRole {
    ORG_ADMIN = "ORG_ADMIN",
    HSE_MANAGER = "HSE_MANAGER",
    SITE_SUPERVISOR = "SITE_SUPERVISOR",
    WORKER = "WORKER",
    CONTRACTOR = "CONTRACTOR",
    AUDITOR = "AUDITOR"
}
export declare enum IncidentSeverity {
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3,
    CRITICAL = 4,
    CATASTROPHIC = 5
}
export declare enum IncidentStatus {
    REPORTED = "REPORTED",
    TRIAGED = "TRIAGED",
    INVESTIGATING = "INVESTIGATING",
    RCA = "RCA",
    CAPA_IN_PROGRESS = "CAPA_IN_PROGRESS",
    VERIFIED = "VERIFIED",
    CLOSED = "CLOSED"
}
export declare enum ActionStatus {
    OPEN = "OPEN",
    IN_PROGRESS = "IN_PROGRESS",
    OVERDUE = "OVERDUE",
    COMPLETED = "COMPLETED",
    VERIFIED = "VERIFIED",
    CLOSED = "CLOSED"
}
export declare enum ActionType {
    CORRECTIVE = "CORRECTIVE",
    PREVENTIVE = "PREVENTIVE",
    IMPROVEMENT = "IMPROVEMENT"
}
export declare enum PermitType {
    HOT_WORK = "HOT_WORK",
    CONFINED_SPACE = "CONFINED_SPACE",
    WORK_AT_HEIGHT = "WORK_AT_HEIGHT",
    ELECTRICAL = "ELECTRICAL",
    EXCAVATION = "EXCAVATION",
    LIFTING = "LIFTING",
    RADIATION = "RADIATION"
}
export declare enum PermitStatus {
    REQUESTED = "REQUESTED",
    RISK_ASSESSED = "RISK_ASSESSED",
    ISOLATIONS_SET = "ISOLATIONS_SET",
    APPROVED = "APPROVED",
    ACTIVE = "ACTIVE",
    SUSPENDED = "SUSPENDED",
    HAND_BACK = "HAND_BACK",
    CLOSED = "CLOSED",
    CANCELLED = "CANCELLED"
}
export declare enum InspectionStatus {
    SCHEDULED = "SCHEDULED",
    IN_PROGRESS = "IN_PROGRESS",
    COMPLETED = "COMPLETED",
    OVERDUE = "OVERDUE"
}
export declare enum FindingSeverity {
    OBSERVATION = "OBSERVATION",
    MINOR = "MINOR",
    MAJOR = "MAJOR",
    CRITICAL = "CRITICAL"
}
export declare enum RiskLevel {
    VERY_LOW = 1,
    LOW = 2,
    MEDIUM = 3,
    HIGH = 4,
    VERY_HIGH = 5
}
export declare enum HazardCategory {
    BIOLOGICAL = "BIOLOGICAL",
    CHEMICAL = "CHEMICAL",
    ERGONOMIC = "ERGONOMIC",
    PHYSICAL = "PHYSICAL",
    PSYCHOSOCIAL = "PSYCHOSOCIAL",
    SAFETY = "SAFETY"
}
export declare enum ControlType {
    ELIMINATION = "ELIMINATION",
    SUBSTITUTION = "SUBSTITUTION",
    ENGINEERING = "ENGINEERING",
    ADMINISTRATIVE = "ADMINISTRATIVE",
    PPE = "PPE"
}
//# sourceMappingURL=index.d.ts.map