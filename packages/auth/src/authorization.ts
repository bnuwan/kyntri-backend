import { AuthContext, Permission, DEFAULT_ROLE_PERMISSIONS, UserRole } from '@kyntri/types';

export interface AuthorizationOptions {
  resource: string;
  action: string;
  resourceId?: string;
  siteId?: string;
  tenantId?: string;
  ownerId?: string;
}

export class Authorization {
  private rolePermissions: Map<UserRole, Permission[]>;

  constructor(customPermissions?: Array<{ role: UserRole; permissions: Permission[] }>) {
    this.rolePermissions = new Map();
    
    // Load default permissions
    DEFAULT_ROLE_PERMISSIONS.forEach(({ role, permissions }) => {
      this.rolePermissions.set(role, permissions);
    });

    // Override with custom permissions if provided
    if (customPermissions) {
      customPermissions.forEach(({ role, permissions }) => {
        this.rolePermissions.set(role, permissions);
      });
    }
  }

  hasPermission(context: AuthContext, options: AuthorizationOptions): boolean {
    if (!context.isAuthenticated) {
      return false;
    }

    const permissions = this.rolePermissions.get(context.role);
    if (!permissions) {
      return false;
    }

    // Check for wildcard permission (ORG_ADMIN)
    const wildcardPermission = permissions.find(
      p => p.resource === '*' && p.action === options.action
    );
    if (wildcardPermission) {
      return this.checkScope(context, wildcardPermission, options);
    }

    // Check for specific resource permission
    const specificPermission = permissions.find(
      p => p.resource === options.resource && p.action === options.action
    );
    if (specificPermission) {
      return this.checkScope(context, specificPermission, options);
    }

    return false;
  }

  private checkScope(context: AuthContext, permission: Permission, options: AuthorizationOptions): boolean {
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

  canCreateIncident(context: AuthContext, siteId: string): boolean {
    return this.hasPermission(context, {
      resource: 'incidents',
      action: 'create',
      siteId,
      tenantId: context.tenantId,
    });
  }

  canReadIncident(context: AuthContext, incident: { siteId: string; createdBy: string; tenantId: string }): boolean {
    return this.hasPermission(context, {
      resource: 'incidents',
      action: 'read',
      siteId: incident.siteId,
      tenantId: incident.tenantId,
      ownerId: incident.createdBy,
    });
  }

  canUpdateIncident(context: AuthContext, incident: { siteId: string; createdBy: string; tenantId: string }): boolean {
    return this.hasPermission(context, {
      resource: 'incidents',
      action: 'update',
      siteId: incident.siteId,
      tenantId: incident.tenantId,
      ownerId: incident.createdBy,
    });
  }

  canApproveIncident(context: AuthContext, incident: { siteId: string; tenantId: string }): boolean {
    return this.hasPermission(context, {
      resource: 'incidents',
      action: 'approve',
      siteId: incident.siteId,
      tenantId: incident.tenantId,
    });
  }

  canCreateAction(context: AuthContext, siteId: string): boolean {
    return this.hasPermission(context, {
      resource: 'actions',
      action: 'create',
      siteId,
      tenantId: context.tenantId,
    });
  }

  canAssignAction(context: AuthContext, siteId: string): boolean {
    return this.hasPermission(context, {
      resource: 'actions',
      action: 'assign',
      siteId,
      tenantId: context.tenantId,
    });
  }

  canUpdateAction(context: AuthContext, action: { siteId: string; assignedTo: string; tenantId: string }): boolean {
    return this.hasPermission(context, {
      resource: 'actions',
      action: 'update',
      siteId: action.siteId,
      tenantId: action.tenantId,
      ownerId: action.assignedTo,
    });
  }

  canCreatePermit(context: AuthContext, siteId: string): boolean {
    return this.hasPermission(context, {
      resource: 'permits',
      action: 'create',
      siteId,
      tenantId: context.tenantId,
    });
  }

  canApprovePermit(context: AuthContext, permit: { siteId: string; tenantId: string }): boolean {
    return this.hasPermission(context, {
      resource: 'permits',
      action: 'approve',
      siteId: permit.siteId,
      tenantId: permit.tenantId,
    });
  }

  canReadPermit(context: AuthContext, permit: { siteId: string; requestedBy: string; permitHolderIds: string[]; tenantId: string }): boolean {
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

  canCreateInspection(context: AuthContext, siteId: string): boolean {
    return this.hasPermission(context, {
      resource: 'inspections',
      action: 'create',
      siteId,
      tenantId: context.tenantId,
    });
  }

  canUpdateInspection(context: AuthContext, inspection: { siteId: string; assignedTo: string; inspectorIds: string[]; tenantId: string }): boolean {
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
  hasElevatedPrivileges(context: AuthContext): boolean {
    return [UserRole.ORG_ADMIN, UserRole.HSE_MANAGER].includes(context.role);
  }

  // Utility method to check if user can access multiple sites
  canAccessMultipleSites(context: AuthContext): boolean {
    return this.hasElevatedPrivileges(context) || context.siteIds.length > 1;
  }

  // Get accessible sites for user
  getAccessibleSites(context: AuthContext, allSites: string[]): string[] {
    if (this.hasElevatedPrivileges(context)) {
      return allSites; // Can access all sites in tenant
    }
    return context.siteIds; // Can only access assigned sites
  }
}