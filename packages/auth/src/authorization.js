"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Authorization = void 0;
const types_1 = require("@kyntri/types");
class Authorization {
    constructor(customPermissions) {
        this.rolePermissions = new Map();
        // Load default permissions
        types_1.DEFAULT_ROLE_PERMISSIONS.forEach(({ role, permissions }) => {
            this.rolePermissions.set(role, permissions);
        });
        // Override with custom permissions if provided
        if (customPermissions) {
            customPermissions.forEach(({ role, permissions }) => {
                this.rolePermissions.set(role, permissions);
            });
        }
    }
    hasPermission(context, options) {
        if (!context.isAuthenticated) {
            return false;
        }
        const permissions = this.rolePermissions.get(context.role);
        if (!permissions) {
            return false;
        }
        // Check for wildcard permission (ORG_ADMIN)
        const wildcardPermission = permissions.find(p => p.resource === '*' && p.action === options.action);
        if (wildcardPermission) {
            return this.checkScope(context, wildcardPermission, options);
        }
        // Check for specific resource permission
        const specificPermission = permissions.find(p => p.resource === options.resource && p.action === options.action);
        if (specificPermission) {
            return this.checkScope(context, specificPermission, options);
        }
        return false;
    }
    checkScope(context, permission, options) {
        switch (permission.scope) {
            case 'all':
                return true;
            case 'tenant':
                // User can access resources in their tenant
                return !options.tenantId || context.tenantId === options.tenantId;
            case 'site':
                // User can access resources in their assigned sites
                if (options.siteId) {
                    return context.siteIds.includes(options.siteId);
                }
                return true; // No site restriction
            case 'own':
                // User can only access their own resources
                if (options.ownerId) {
                    return context.userId === options.ownerId;
                }
                // Check conditions for additional ownership rules
                if (permission.conditions?.assignedTo === 'self') {
                    // This would be checked at the application level with actual data
                    return true;
                }
                return context.userId === options.resourceId;
            default:
                return false;
        }
    }
    canCreateIncident(context, siteId) {
        return this.hasPermission(context, {
            resource: 'incidents',
            action: 'create',
            siteId,
            tenantId: context.tenantId,
        });
    }
    canReadIncident(context, incident) {
        return this.hasPermission(context, {
            resource: 'incidents',
            action: 'read',
            siteId: incident.siteId,
            tenantId: incident.tenantId,
            ownerId: incident.createdBy,
        });
    }
    canUpdateIncident(context, incident) {
        return this.hasPermission(context, {
            resource: 'incidents',
            action: 'update',
            siteId: incident.siteId,
            tenantId: incident.tenantId,
            ownerId: incident.createdBy,
        });
    }
    canApproveIncident(context, incident) {
        return this.hasPermission(context, {
            resource: 'incidents',
            action: 'approve',
            siteId: incident.siteId,
            tenantId: incident.tenantId,
        });
    }
    canCreateAction(context, siteId) {
        return this.hasPermission(context, {
            resource: 'actions',
            action: 'create',
            siteId,
            tenantId: context.tenantId,
        });
    }
    canAssignAction(context, siteId) {
        return this.hasPermission(context, {
            resource: 'actions',
            action: 'assign',
            siteId,
            tenantId: context.tenantId,
        });
    }
    canUpdateAction(context, action) {
        return this.hasPermission(context, {
            resource: 'actions',
            action: 'update',
            siteId: action.siteId,
            tenantId: action.tenantId,
            ownerId: action.assignedTo,
        });
    }
    canCreatePermit(context, siteId) {
        return this.hasPermission(context, {
            resource: 'permits',
            action: 'create',
            siteId,
            tenantId: context.tenantId,
        });
    }
    canApprovePermit(context, permit) {
        return this.hasPermission(context, {
            resource: 'permits',
            action: 'approve',
            siteId: permit.siteId,
            tenantId: permit.tenantId,
        });
    }
    canReadPermit(context, permit) {
        // User can read permit if they created it or are a permit holder
        const isOwner = permit.requestedBy === context.userId;
        const isPermitHolder = permit.permitHolderIds.includes(context.userId);
        if (isOwner || isPermitHolder) {
            return this.hasPermission(context, {
                resource: 'permits',
                action: 'read',
                siteId: permit.siteId,
                tenantId: permit.tenantId,
                ownerId: context.userId,
            });
        }
        return this.hasPermission(context, {
            resource: 'permits',
            action: 'read',
            siteId: permit.siteId,
            tenantId: permit.tenantId,
        });
    }
    canCreateInspection(context, siteId) {
        return this.hasPermission(context, {
            resource: 'inspections',
            action: 'create',
            siteId,
            tenantId: context.tenantId,
        });
    }
    canUpdateInspection(context, inspection) {
        // User can update if they are assigned or are an inspector
        const isAssigned = inspection.assignedTo === context.userId;
        const isInspector = inspection.inspectorIds.includes(context.userId);
        if (isAssigned || isInspector) {
            return this.hasPermission(context, {
                resource: 'inspections',
                action: 'update',
                siteId: inspection.siteId,
                tenantId: inspection.tenantId,
                ownerId: context.userId,
            });
        }
        return this.hasPermission(context, {
            resource: 'inspections',
            action: 'update',
            siteId: inspection.siteId,
            tenantId: inspection.tenantId,
        });
    }
    // Utility method to check if user has elevated privileges
    hasElevatedPrivileges(context) {
        return [types_1.UserRole.ORG_ADMIN, types_1.UserRole.HSE_MANAGER].includes(context.role);
    }
    // Utility method to check if user can access multiple sites
    canAccessMultipleSites(context) {
        return this.hasElevatedPrivileges(context) || context.siteIds.length > 1;
    }
    // Get accessible sites for user
    getAccessibleSites(context, allSites) {
        if (this.hasElevatedPrivileges(context)) {
            return allSites; // Can access all sites in tenant
        }
        return context.siteIds; // Can only access assigned sites
    }
}
exports.Authorization = Authorization;
//# sourceMappingURL=authorization.js.map