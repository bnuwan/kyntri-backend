import { AuthContext, Permission, UserRole } from '@kyntri/types';
export interface AuthorizationOptions {
    resource: string;
    action: string;
    resourceId?: string;
    siteId?: string;
    tenantId?: string;
    ownerId?: string;
}
export declare class Authorization {
    private rolePermissions;
    constructor(customPermissions?: Array<{
        role: UserRole;
        permissions: Permission[];
    }>);
    hasPermission(context: AuthContext, options: AuthorizationOptions): boolean;
    private checkScope;
    canCreateIncident(context: AuthContext, siteId: string): boolean;
    canReadIncident(context: AuthContext, incident: {
        siteId: string;
        createdBy: string;
        tenantId: string;
    }): boolean;
    canUpdateIncident(context: AuthContext, incident: {
        siteId: string;
        createdBy: string;
        tenantId: string;
    }): boolean;
    canApproveIncident(context: AuthContext, incident: {
        siteId: string;
        tenantId: string;
    }): boolean;
    canCreateAction(context: AuthContext, siteId: string): boolean;
    canAssignAction(context: AuthContext, siteId: string): boolean;
    canUpdateAction(context: AuthContext, action: {
        siteId: string;
        assignedTo: string;
        tenantId: string;
    }): boolean;
    canCreatePermit(context: AuthContext, siteId: string): boolean;
    canApprovePermit(context: AuthContext, permit: {
        siteId: string;
        tenantId: string;
    }): boolean;
    canReadPermit(context: AuthContext, permit: {
        siteId: string;
        requestedBy: string;
        permitHolderIds: string[];
        tenantId: string;
    }): boolean;
    canCreateInspection(context: AuthContext, siteId: string): boolean;
    canUpdateInspection(context: AuthContext, inspection: {
        siteId: string;
        assignedTo: string;
        inspectorIds: string[];
        tenantId: string;
    }): boolean;
    hasElevatedPrivileges(context: AuthContext): boolean;
    canAccessMultipleSites(context: AuthContext): boolean;
    getAccessibleSites(context: AuthContext, allSites: string[]): string[];
}
//# sourceMappingURL=authorization.d.ts.map