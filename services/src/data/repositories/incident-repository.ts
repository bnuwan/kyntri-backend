import { BaseRepository, PaginatedResult, QueryOptions } from '../base-repository';
import { Incident, IncidentStatus, IncidentSeverity } from '@kyntri/types';
import { getCurrentTimestamp } from '@kyntri/utils';

export interface IncidentQueryOptions extends QueryOptions {
  status?: IncidentStatus;
  severity?: IncidentSeverity;
  assignedTo?: string;
  reportedBy?: string;
  siteId?: string;
  fromDate?: string;
  toDate?: string;
}

export class IncidentRepository extends BaseRepository<Incident> {
  constructor() {
    super('INCIDENT');
  }

  protected generatePK(incident: Incident): string {
    return `INCIDENT#${incident.tenantId}#${incident.id}`;
  }

  protected generateSK(incident: Incident): string {
    return 'METADATA';
  }

  protected fromDynamoItem(item: any): Incident {
    return {
      id: item.id,
      tenantId: item.tenantId,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      createdBy: item.createdBy,
      updatedBy: item.updatedBy,
      title: item.title,
      description: item.description,
      siteId: item.siteId,
      assetId: item.assetId,
      location: item.location,
      severity: item.severity,
      status: item.status,
      reportedBy: item.reportedBy,
      reportedAt: item.reportedAt,
      occurredAt: item.occurredAt,
      discoveredAt: item.discoveredAt,
      assignedTo: item.assignedTo,
      category: item.category,
      subcategory: item.subcategory,
      potentialSeverity: item.potentialSeverity,
      injured: item.injured || [],
      witnesses: item.witnesses || [],
      investigationStartedAt: item.investigationStartedAt,
      investigationCompletedAt: item.investigationCompletedAt,
      rootCause: item.rootCause,
      contributingFactors: item.contributingFactors || [],
      reportableToAuthorities: item.reportableToAuthorities || false,
      authoritiesNotifiedAt: item.authoritiesNotifiedAt,
      regulatoryReference: item.regulatoryReference,
      attachments: item.attachments || [],
      comments: item.comments || [],
      tags: item.tags || [],
      customFields: item.customFields || {},
    };
  }

  protected toDynamoItem(incident: Incident): any {
    const baseItem = super.toDynamoItem(incident);
    
    return {
      ...baseItem,
      // GSI1 for tenant-based queries
      GSI1PK: `TENANT#${incident.tenantId}`,
      GSI1SK: `INCIDENT#${incident.createdAt}#${incident.id}`,
      // GSI2 for status-based queries
      GSI2PK: `TENANT#${incident.tenantId}#STATUS#${incident.status}`,
      GSI2SK: `${incident.createdAt}#${incident.id}`,
    };
  }

  /**
   * Get incidents by status
   */
  async getByStatus(
    status: IncidentStatus,
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    try {
      const pk = `TENANT#${tenantId}#STATUS#${status}`;
      
      const result = await this.db.query(pk, {
        indexName: 'GSI2',
        limit: options.limit,
        lastEvaluatedKey: options.lastEvaluatedKey,
        scanIndexForward: options.sortOrder !== 'desc',
        filterExpression: options.filterExpression,
        filterValues: options.filterValues,
      });

      const incidents = result.items
        .filter(item => !item.deletedAt)
        .map(item => this.fromDynamoItem(item));

      return {
        items: incidents,
        lastEvaluatedKey: result.lastEvaluatedKey,
        count: result.count,
        hasMore: !!result.lastEvaluatedKey,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get incidents assigned to user
   */
  async getAssignedToUser(
    userId: string,
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    const filterExpression = 'assignedTo = :userId';
    const filterValues = { ':userId': userId };

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues,
    });
  }

  /**
   * Get incidents reported by user
   */
  async getReportedByUser(
    userId: string,
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    const filterExpression = 'reportedBy = :userId';
    const filterValues = { ':userId': userId };

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues,
    });
  }

  /**
   * Get open incidents (not closed)
   */
  async getOpenIncidents(
    tenantId: string,
    siteId?: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    let filterExpression = '#status <> :closedStatus';
    const filterValues = { ':closedStatus': IncidentStatus.CLOSED };
    const expressionAttributeNames = { '#status': 'status' };

    if (siteId) {
      filterExpression += ' AND siteId = :siteId';
      filterValues[':siteId'] = siteId;
    }

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues: {
        ...options.filterValues,
        ...filterValues,
      },
    });
  }

  /**
   * Get overdue incidents (open incidents past SLA)
   */
  async getOverdueIncidents(
    tenantId: string,
    slaHours: number = 72,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    const overdueThreshold = new Date();
    overdueThreshold.setHours(overdueThreshold.getHours() - slaHours);
    const overdueTimestamp = overdueThreshold.toISOString();

    const filterExpression = '#status <> :closedStatus AND createdAt < :overdueThreshold';
    const filterValues = {
      ':closedStatus': IncidentStatus.CLOSED,
      ':overdueThreshold': overdueTimestamp,
    };

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues,
    });
  }

  /**
   * Get incidents by severity
   */
  async getBySeverity(
    severity: IncidentSeverity,
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    const filterExpression = 'severity = :severity';
    const filterValues = { ':severity': severity };

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues,
    });
  }

  /**
   * Get high severity incidents (severity >= 4)
   */
  async getHighSeverityIncidents(
    tenantId: string,
    siteId?: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    let filterExpression = 'severity >= :highSeverity';
    const filterValues = { ':highSeverity': IncidentSeverity.CRITICAL };

    if (siteId) {
      filterExpression += ' AND siteId = :siteId';
      filterValues[':siteId'] = siteId;
    }

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues,
    });
  }

  /**
   * Get incidents requiring authority notification
   */
  async getRequiringAuthorityNotification(
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    const filterExpression = 'reportableToAuthorities = :reportable AND attribute_not_exists(authoritiesNotifiedAt)';
    const filterValues = { ':reportable': true };

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues,
    });
  }

  /**
   * Search incidents by text
   */
  async searchByText(
    searchText: string,
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<Incident>> {
    // Simple text search in title and description
    // In production, you'd use OpenSearch for full-text search
    const filterExpression = 'contains(title, :searchText) OR contains(description, :searchText)';
    const filterValues = { ':searchText': searchText };

    return await this.listByTenant(tenantId, {
      ...options,
      filterExpression,
      filterValues,
    });
  }

  /**
   * Get incident statistics for dashboard
   */
  async getStatistics(
    tenantId: string,
    siteId?: string,
    fromDate?: string,
    toDate?: string
  ): Promise<{
    total: number;
    byStatus: Record<IncidentStatus, number>;
    bySeverity: Record<string, number>;
    overdue: number;
  }> {
    // This is a simplified version - in production you'd use aggregation
    // or maintain separate statistics tables
    
    const options: QueryOptions = { limit: 1000 };
    let incidents: Incident[];

    if (siteId) {
      const result = await this.listBySite(siteId, tenantId, options);
      incidents = result.items;
    } else {
      const result = await this.listByTenant(tenantId, options);
      incidents = result.items;
    }

    // Filter by date range if provided
    if (fromDate || toDate) {
      incidents = incidents.filter(incident => {
        const createdAt = new Date(incident.createdAt);
        if (fromDate && createdAt < new Date(fromDate)) return false;
        if (toDate && createdAt > new Date(toDate)) return false;
        return true;
      });
    }

    const stats = {
      total: incidents.length,
      byStatus: {} as Record<IncidentStatus, number>,
      bySeverity: {} as Record<string, number>,
      overdue: 0,
    };

    // Initialize status counts
    Object.values(IncidentStatus).forEach(status => {
      stats.byStatus[status] = 0;
    });

    // Initialize severity counts
    for (let i = 1; i <= 5; i++) {
      stats.bySeverity[i.toString()] = 0;
    }

    // Count incidents
    const now = new Date();
    const overdueThreshold = new Date(now.getTime() - 72 * 60 * 60 * 1000); // 72 hours

    incidents.forEach(incident => {
      stats.byStatus[incident.status]++;
      stats.bySeverity[incident.severity.toString()]++;

      if (
        incident.status !== IncidentStatus.CLOSED &&
        new Date(incident.createdAt) < overdueThreshold
      ) {
        stats.overdue++;
      }
    });

    return stats;
  }

  /**
   * Update incident status
   */
  async updateStatus(
    id: string,
    status: IncidentStatus,
    tenantId: string,
    userId: string,
    assignedTo?: string
  ): Promise<Incident> {
    const updates: Partial<Incident> = {
      status,
      ...(assignedTo && { assignedTo }),
    };

    // Set investigation dates based on status
    if (status === IncidentStatus.INVESTIGATING && !updates.investigationStartedAt) {
      updates.investigationStartedAt = getCurrentTimestamp();
    }

    if (status === IncidentStatus.VERIFIED && !updates.investigationCompletedAt) {
      updates.investigationCompletedAt = getCurrentTimestamp();
    }

    // Update GSI2 sort key for status-based queries
    const updatedIncident = await this.update(id, updates, tenantId, userId);
    
    // Update GSI2 keys
    const pk = this.generatePK(updatedIncident);
    const sk = this.generateSK(updatedIncident);
    
    await this.db.update(pk, sk, {
      GSI2PK: `TENANT#${tenantId}#STATUS#${status}`,
      GSI2SK: `${updatedIncident.createdAt}#${id}`,
    });

    return updatedIncident;
  }
}

// Singleton instance
let incidentRepository: IncidentRepository;

export function getIncidentRepository(): IncidentRepository {
  if (!incidentRepository) {
    incidentRepository = new IncidentRepository();
  }
  return incidentRepository;
}