import { DynamoDBService, getDynamoDBService } from './dynamodb-client';
import { generateId, getCurrentTimestamp, createLogger } from '@kyntri/utils';
import { BaseEntity, AuditLog } from '@kyntri/types';

const logger = createLogger();

export interface PaginationOptions {
  limit?: number;
  lastEvaluatedKey?: any;
}

export interface QueryOptions extends PaginationOptions {
  sortOrder?: 'asc' | 'desc';
  filterExpression?: string;
  filterValues?: any;
}

export interface PaginatedResult<T> {
  items: T[];
  lastEvaluatedKey?: any;
  count: number;
  hasMore: boolean;
}

export abstract class BaseRepository<T extends BaseEntity> {
  protected db: DynamoDBService;
  protected entityType: string;

  constructor(entityType: string) {
    this.db = getDynamoDBService();
    this.entityType = entityType;
  }

  /**
   * Generate primary key for entity
   */
  protected abstract generatePK(entity: T): string;

  /**
   * Generate sort key for entity
   */
  protected abstract generateSK(entity: T): string;

  /**
   * Convert DynamoDB item to entity
   */
  protected abstract fromDynamoItem(item: any): T;

  /**
   * Convert entity to DynamoDB item
   */
  protected toDynamoItem(entity: T): any {
    const pk = this.generatePK(entity);
    const sk = this.generateSK(entity);

    return {
      PK: pk,
      SK: sk,
      EntityType: this.entityType,
      ...entity,
    };
  }

  /**
   * Create a new entity
   */
  async create(entity: Omit<T, keyof BaseEntity>, tenantId: string, userId: string): Promise<T> {
    const now = getCurrentTimestamp();
    const fullEntity = {
      ...entity,
      id: generateId(),
      tenantId,
      createdAt: now,
      updatedAt: now,
      createdBy: userId,
      updatedBy: userId,
    } as T;

    const dynamoItem = this.toDynamoItem(fullEntity);
    
    try {
      await this.db.put(dynamoItem);
      
      // Create audit log
      await this.createAuditLog(fullEntity, 'CREATE', userId);
      
      logger.info(`Created ${this.entityType}`, {
        entityType: this.entityType,
        entityId: fullEntity.id,
        tenantId,
        userId,
      });

      return fullEntity;
    } catch (error) {
      logger.error(`Failed to create ${this.entityType}`, error as Error, {
        entityType: this.entityType,
        tenantId,
        userId,
      });
      throw error;
    }
  }

  /**
   * Get entity by ID
   */
  async getById(id: string, tenantId: string): Promise<T | null> {
    try {
      const pk = `${this.entityType.toUpperCase()}#${tenantId}#${id}`;
      const sk = 'METADATA';
      
      const item = await this.db.get(pk, sk);
      
      if (!item) {
        return null;
      }

      // Verify tenant isolation
      if (item.tenantId !== tenantId) {
        logger.securityLog(`Attempted cross-tenant access`, {
          entityType: this.entityType,
          entityId: id,
          requestedTenant: tenantId,
          actualTenant: item.tenantId,
        });
        return null;
      }

      return this.fromDynamoItem(item);
    } catch (error) {
      logger.error(`Failed to get ${this.entityType}`, error as Error, {
        entityType: this.entityType,
        entityId: id,
        tenantId,
      });
      throw error;
    }
  }

  /**
   * Update entity
   */
  async update(
    id: string,
    updates: Partial<T>,
    tenantId: string,
    userId: string,
    conditions?: string
  ): Promise<T> {
    const now = getCurrentTimestamp();
    const updatesWithMeta = {
      ...updates,
      updatedAt: now,
      updatedBy: userId,
    };

    try {
      const pk = `${this.entityType.toUpperCase()}#${tenantId}#${id}`;
      const sk = 'METADATA';
      
      // Add tenant isolation condition
      const tenantCondition = 'tenantId = :tenantId';
      const fullConditions = conditions 
        ? `${tenantCondition} AND ${conditions}`
        : tenantCondition;

      const result = await this.db.update(pk, sk, updatesWithMeta, fullConditions);
      
      const updatedEntity = this.fromDynamoItem(result);
      
      // Create audit log
      await this.createAuditLog(updatedEntity, 'UPDATE', userId, updates);
      
      logger.info(`Updated ${this.entityType}`, {
        entityType: this.entityType,
        entityId: id,
        tenantId,
        userId,
      });

      return updatedEntity;
    } catch (error) {
      logger.error(`Failed to update ${this.entityType}`, error as Error, {
        entityType: this.entityType,
        entityId: id,
        tenantId,
        userId,
      });
      throw error;
    }
  }

  /**
   * Delete entity (soft delete - mark as deleted)
   */
  async delete(id: string, tenantId: string, userId: string): Promise<void> {
    try {
      const entity = await this.getById(id, tenantId);
      if (!entity) {
        throw new Error(`${this.entityType} not found`);
      }

      await this.update(id, { deletedAt: getCurrentTimestamp() } as Partial<T>, tenantId, userId);
      
      // Create audit log
      await this.createAuditLog(entity, 'DELETE', userId);
      
      logger.info(`Deleted ${this.entityType}`, {
        entityType: this.entityType,
        entityId: id,
        tenantId,
        userId,
      });
    } catch (error) {
      logger.error(`Failed to delete ${this.entityType}`, error as Error, {
        entityType: this.entityType,
        entityId: id,
        tenantId,
        userId,
      });
      throw error;
    }
  }

  /**
   * List entities for tenant
   */
  async listByTenant(
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<T>> {
    try {
      const pk = `TENANT#${tenantId}`;
      
      const queryOptions = {
        sk: { begins_with: this.entityType.toUpperCase() },
        indexName: 'GSI1',
        limit: options.limit,
        lastEvaluatedKey: options.lastEvaluatedKey,
        scanIndexForward: options.sortOrder !== 'desc',
        filterExpression: options.filterExpression,
        filterValues: options.filterValues,
      };

      const result = await this.db.query(pk, queryOptions);
      
      const items = result.items
        .filter(item => item.tenantId === tenantId && !item.deletedAt)
        .map(item => this.fromDynamoItem(item));

      return {
        items,
        lastEvaluatedKey: result.lastEvaluatedKey,
        count: result.count,
        hasMore: !!result.lastEvaluatedKey,
      };
    } catch (error) {
      logger.error(`Failed to list ${this.entityType}`, error as Error, {
        entityType: this.entityType,
        tenantId,
      });
      throw error;
    }
  }

  /**
   * List entities by site
   */
  async listBySite(
    siteId: string,
    tenantId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<T>> {
    try {
      const filterExpression = options.filterExpression
        ? `siteId = :siteId AND ${options.filterExpression}`
        : 'siteId = :siteId';
      
      const filterValues = {
        ':siteId': siteId,
        ...options.filterValues,
      };

      return await this.listByTenant(tenantId, {
        ...options,
        filterExpression,
        filterValues,
      });
    } catch (error) {
      logger.error(`Failed to list ${this.entityType} by site`, error as Error, {
        entityType: this.entityType,
        siteId,
        tenantId,
      });
      throw error;
    }
  }

  /**
   * Create audit log entry
   */
  protected async createAuditLog(
    entity: T,
    action: 'CREATE' | 'UPDATE' | 'DELETE',
    userId: string,
    changes?: any
  ): Promise<void> {
    const auditLog: AuditLog = {
      entityType: this.entityType,
      entityId: entity.id,
      action,
      changes,
      userId,
      timestamp: getCurrentTimestamp(),
      correlationId: generateId(),
    };

    const auditItem = {
      PK: `AUDIT#${entity.tenantId}#${entity.id}`,
      SK: `${getCurrentTimestamp()}#${generateId()}`,
      EntityType: 'AUDIT_LOG',
      ...auditLog,
    };

    try {
      await this.db.put(auditItem);
    } catch (error) {
      // Log but don't fail the main operation for audit log errors
      logger.error('Failed to create audit log', error as Error, {
        entityType: this.entityType,
        entityId: entity.id,
        action,
      });
    }
  }

  /**
   * Get audit history for entity
   */
  async getAuditHistory(
    entityId: string,
    tenantId: string,
    options: PaginationOptions = {}
  ): Promise<PaginatedResult<AuditLog>> {
    try {
      const pk = `AUDIT#${tenantId}#${entityId}`;
      
      const result = await this.db.query(pk, {
        limit: options.limit,
        lastEvaluatedKey: options.lastEvaluatedKey,
        scanIndexForward: false, // Most recent first
      });

      const auditLogs = result.items.map(item => ({
        entityType: item.entityType,
        entityId: item.entityId,
        action: item.action,
        changes: item.changes,
        userId: item.userId,
        timestamp: item.timestamp,
        correlationId: item.correlationId,
      }));

      return {
        items: auditLogs,
        lastEvaluatedKey: result.lastEvaluatedKey,
        count: result.count,
        hasMore: !!result.lastEvaluatedKey,
      };
    } catch (error) {
      logger.error('Failed to get audit history', error as Error, {
        entityType: this.entityType,
        entityId,
        tenantId,
      });
      throw error;
    }
  }
}