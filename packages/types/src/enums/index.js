"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ControlType = exports.HazardCategory = exports.RiskLevel = exports.FindingSeverity = exports.InspectionStatus = exports.PermitStatus = exports.PermitType = exports.ActionType = exports.ActionStatus = exports.IncidentStatus = exports.IncidentSeverity = exports.UserRole = void 0;
var UserRole;
(function (UserRole) {
    UserRole["ORG_ADMIN"] = "ORG_ADMIN";
    UserRole["HSE_MANAGER"] = "HSE_MANAGER";
    UserRole["SITE_SUPERVISOR"] = "SITE_SUPERVISOR";
    UserRole["WORKER"] = "WORKER";
    UserRole["CONTRACTOR"] = "CONTRACTOR";
    UserRole["AUDITOR"] = "AUDITOR";
})(UserRole || (exports.UserRole = UserRole = {}));
var IncidentSeverity;
(function (IncidentSeverity) {
    IncidentSeverity[IncidentSeverity["LOW"] = 1] = "LOW";
    IncidentSeverity[IncidentSeverity["MEDIUM"] = 2] = "MEDIUM";
    IncidentSeverity[IncidentSeverity["HIGH"] = 3] = "HIGH";
    IncidentSeverity[IncidentSeverity["CRITICAL"] = 4] = "CRITICAL";
    IncidentSeverity[IncidentSeverity["CATASTROPHIC"] = 5] = "CATASTROPHIC";
})(IncidentSeverity || (exports.IncidentSeverity = IncidentSeverity = {}));
var IncidentStatus;
(function (IncidentStatus) {
    IncidentStatus["REPORTED"] = "REPORTED";
    IncidentStatus["TRIAGED"] = "TRIAGED";
    IncidentStatus["INVESTIGATING"] = "INVESTIGATING";
    IncidentStatus["RCA"] = "RCA";
    IncidentStatus["CAPA_IN_PROGRESS"] = "CAPA_IN_PROGRESS";
    IncidentStatus["VERIFIED"] = "VERIFIED";
    IncidentStatus["CLOSED"] = "CLOSED";
})(IncidentStatus || (exports.IncidentStatus = IncidentStatus = {}));
var ActionStatus;
(function (ActionStatus) {
    ActionStatus["OPEN"] = "OPEN";
    ActionStatus["IN_PROGRESS"] = "IN_PROGRESS";
    ActionStatus["OVERDUE"] = "OVERDUE";
    ActionStatus["COMPLETED"] = "COMPLETED";
    ActionStatus["VERIFIED"] = "VERIFIED";
    ActionStatus["CLOSED"] = "CLOSED";
})(ActionStatus || (exports.ActionStatus = ActionStatus = {}));
var ActionType;
(function (ActionType) {
    ActionType["CORRECTIVE"] = "CORRECTIVE";
    ActionType["PREVENTIVE"] = "PREVENTIVE";
    ActionType["IMPROVEMENT"] = "IMPROVEMENT";
})(ActionType || (exports.ActionType = ActionType = {}));
var PermitType;
(function (PermitType) {
    PermitType["HOT_WORK"] = "HOT_WORK";
    PermitType["CONFINED_SPACE"] = "CONFINED_SPACE";
    PermitType["WORK_AT_HEIGHT"] = "WORK_AT_HEIGHT";
    PermitType["ELECTRICAL"] = "ELECTRICAL";
    PermitType["EXCAVATION"] = "EXCAVATION";
    PermitType["LIFTING"] = "LIFTING";
    PermitType["RADIATION"] = "RADIATION";
})(PermitType || (exports.PermitType = PermitType = {}));
var PermitStatus;
(function (PermitStatus) {
    PermitStatus["REQUESTED"] = "REQUESTED";
    PermitStatus["RISK_ASSESSED"] = "RISK_ASSESSED";
    PermitStatus["ISOLATIONS_SET"] = "ISOLATIONS_SET";
    PermitStatus["APPROVED"] = "APPROVED";
    PermitStatus["ACTIVE"] = "ACTIVE";
    PermitStatus["SUSPENDED"] = "SUSPENDED";
    PermitStatus["HAND_BACK"] = "HAND_BACK";
    PermitStatus["CLOSED"] = "CLOSED";
    PermitStatus["CANCELLED"] = "CANCELLED";
})(PermitStatus || (exports.PermitStatus = PermitStatus = {}));
var InspectionStatus;
(function (InspectionStatus) {
    InspectionStatus["SCHEDULED"] = "SCHEDULED";
    InspectionStatus["IN_PROGRESS"] = "IN_PROGRESS";
    InspectionStatus["COMPLETED"] = "COMPLETED";
    InspectionStatus["OVERDUE"] = "OVERDUE";
})(InspectionStatus || (exports.InspectionStatus = InspectionStatus = {}));
var FindingSeverity;
(function (FindingSeverity) {
    FindingSeverity["OBSERVATION"] = "OBSERVATION";
    FindingSeverity["MINOR"] = "MINOR";
    FindingSeverity["MAJOR"] = "MAJOR";
    FindingSeverity["CRITICAL"] = "CRITICAL";
})(FindingSeverity || (exports.FindingSeverity = FindingSeverity = {}));
var RiskLevel;
(function (RiskLevel) {
    RiskLevel[RiskLevel["VERY_LOW"] = 1] = "VERY_LOW";
    RiskLevel[RiskLevel["LOW"] = 2] = "LOW";
    RiskLevel[RiskLevel["MEDIUM"] = 3] = "MEDIUM";
    RiskLevel[RiskLevel["HIGH"] = 4] = "HIGH";
    RiskLevel[RiskLevel["VERY_HIGH"] = 5] = "VERY_HIGH";
})(RiskLevel || (exports.RiskLevel = RiskLevel = {}));
var HazardCategory;
(function (HazardCategory) {
    HazardCategory["BIOLOGICAL"] = "BIOLOGICAL";
    HazardCategory["CHEMICAL"] = "CHEMICAL";
    HazardCategory["ERGONOMIC"] = "ERGONOMIC";
    HazardCategory["PHYSICAL"] = "PHYSICAL";
    HazardCategory["PSYCHOSOCIAL"] = "PSYCHOSOCIAL";
    HazardCategory["SAFETY"] = "SAFETY";
})(HazardCategory || (exports.HazardCategory = HazardCategory = {}));
var ControlType;
(function (ControlType) {
    ControlType["ELIMINATION"] = "ELIMINATION";
    ControlType["SUBSTITUTION"] = "SUBSTITUTION";
    ControlType["ENGINEERING"] = "ENGINEERING";
    ControlType["ADMINISTRATIVE"] = "ADMINISTRATIVE";
    ControlType["PPE"] = "PPE";
})(ControlType || (exports.ControlType = ControlType = {}));
//# sourceMappingURL=index.js.map