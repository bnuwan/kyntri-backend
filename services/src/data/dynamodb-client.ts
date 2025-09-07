import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { 
  DynamoDBDocumentClient, 
  GetCommand, 
  PutCommand, 
  UpdateCommand, 
  DeleteCommand, 
  QueryCommand, 
  ScanCommand,
  BatchGetCommand,
  BatchWriteCommand,
  TransactWriteCommand,
} from '@aws-sdk/lib-dynamodb';
import { createLogger } from '@kyntri/utils';

const logger = createLogger();

export class DynamoDBService {
  private client: DynamoDBDocumentClient;
  private tableName: string;

  constructor(tableName?: string) {
    const dynamoClient = new DynamoDBClient({
      region: process.env.AWS_REGION || 'us-east-1',
    });
    
    this.client = DynamoDBDocumentClient.from(dynamoClient, {
      marshallOptions: {
        convertEmptyValues: false,
        removeUndefinedValues: true,
        convertClassInstanceToMap: true,
      },
      unmarshallOptions: {
        wrapNumbers: false,
      },
    });
    
    this.tableName = tableName || process.env.MAIN_TABLE_NAME || 'kyntri-main-dev';
  }

  /**
   * Get single item by primary key
   */
  async get(pk: string, sk: string): Promise<any> {
    try {
      const command = new GetCommand({
        TableName: this.tableName,
        Key: { PK: pk, SK: sk },
      });

      const result = await this.client.send(command);
      return result.Item;
    } catch (error) {
      logger.error('DynamoDB get failed', error as Error, { pk, sk });
      throw error;
    }
  }

  /**
   * Put single item
   */
  async put(item: any): Promise<void> {
    try {
      const command = new PutCommand({
        TableName: this.tableName,
        Item: item,
      });

      await this.client.send(command);
      logger.debug('Item saved to DynamoDB', { pk: item.PK, sk: item.SK });
    } catch (error) {
      logger.error('DynamoDB put failed', error as Error, { item: item.PK });
      throw error;
    }
  }

  /**
   * Update item with conditions
   */
  async update(pk: string, sk: string, updates: any, conditions?: string): Promise<any> {
    try {
      const updateExpressions: string[] = [];
      const expressionAttributeNames: any = {};
      const expressionAttributeValues: any = {};

      Object.keys(updates).forEach((key, index) => {
        const attrName = `#attr${index}`;
        const attrValue = `:val${index}`;
        
        updateExpressions.push(`${attrName} = ${attrValue}`);
        expressionAttributeNames[attrName] = key;
        expressionAttributeValues[attrValue] = updates[key];
      });

      const command = new UpdateCommand({
        TableName: this.tableName,
        Key: { PK: pk, SK: sk },
        UpdateExpression: `SET ${updateExpressions.join(', ')}`,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ConditionExpression: conditions,
        ReturnValues: 'ALL_NEW',
      });

      const result = await this.client.send(command);
      return result.Attributes;
    } catch (error) {
      logger.error('DynamoDB update failed', error as Error, { pk, sk });
      throw error;
    }
  }

  /**
   * Delete item
   */
  async delete(pk: string, sk: string): Promise<void> {
    try {
      const command = new DeleteCommand({
        TableName: this.tableName,
        Key: { PK: pk, SK: sk },
      });

      await this.client.send(command);
      logger.debug('Item deleted from DynamoDB', { pk, sk });
    } catch (error) {
      logger.error('DynamoDB delete failed', error as Error, { pk, sk });
      throw error;
    }
  }

  /**
   * Query items by partition key
   */
  async query(
    pk: string,
    options: {
      sk?: { begins_with?: string; between?: [string, string]; equals?: string };
      indexName?: string;
      limit?: number;
      lastEvaluatedKey?: any;
      scanIndexForward?: boolean;
      filterExpression?: string;
      filterValues?: any;
    } = {}
  ): Promise<{ items: any[]; lastEvaluatedKey?: any; count: number }> {
    try {
      let keyConditionExpression = 'PK = :pk';
      const expressionAttributeValues: any = { ':pk': pk };

      // Handle sort key conditions
      if (options.sk) {
        if (options.sk.begins_with) {
          keyConditionExpression += ' AND begins_with(SK, :sk)';
          expressionAttributeValues[':sk'] = options.sk.begins_with;
        } else if (options.sk.between) {
          keyConditionExpression += ' AND SK BETWEEN :sk1 AND :sk2';
          expressionAttributeValues[':sk1'] = options.sk.between[0];
          expressionAttributeValues[':sk2'] = options.sk.between[1];
        } else if (options.sk.equals) {
          keyConditionExpression += ' AND SK = :sk';
          expressionAttributeValues[':sk'] = options.sk.equals;
        }
      }

      const command = new QueryCommand({
        TableName: this.tableName,
        IndexName: options.indexName,
        KeyConditionExpression: keyConditionExpression,
        ExpressionAttributeValues: {
          ...expressionAttributeValues,
          ...options.filterValues,
        },
        FilterExpression: options.filterExpression,
        Limit: options.limit,
        ExclusiveStartKey: options.lastEvaluatedKey,
        ScanIndexForward: options.scanIndexForward,
      });

      const result = await this.client.send(command);
      
      return {
        items: result.Items || [],
        lastEvaluatedKey: result.LastEvaluatedKey,
        count: result.Count || 0,
      };
    } catch (error) {
      logger.error('DynamoDB query failed', error as Error, { pk, options });
      throw error;
    }
  }

  /**
   * Scan table or index
   */
  async scan(options: {
    indexName?: string;
    limit?: number;
    lastEvaluatedKey?: any;
    filterExpression?: string;
    filterValues?: any;
  } = {}): Promise<{ items: any[]; lastEvaluatedKey?: any; count: number }> {
    try {
      const command = new ScanCommand({
        TableName: this.tableName,
        IndexName: options.indexName,
        FilterExpression: options.filterExpression,
        ExpressionAttributeValues: options.filterValues,
        Limit: options.limit,
        ExclusiveStartKey: options.lastEvaluatedKey,
      });

      const result = await this.client.send(command);
      
      return {
        items: result.Items || [],
        lastEvaluatedKey: result.LastEvaluatedKey,
        count: result.Count || 0,
      };
    } catch (error) {
      logger.error('DynamoDB scan failed', error as Error, { options });
      throw error;
    }
  }

  /**
   * Batch get items
   */
  async batchGet(keys: Array<{ pk: string; sk: string }>): Promise<any[]> {
    try {
      const command = new BatchGetCommand({
        RequestItems: {
          [this.tableName]: {
            Keys: keys.map(key => ({ PK: key.pk, SK: key.sk })),
          },
        },
      });

      const result = await this.client.send(command);
      return result.Responses?.[this.tableName] || [];
    } catch (error) {
      logger.error('DynamoDB batchGet failed', error as Error, { keyCount: keys.length });
      throw error;
    }
  }

  /**
   * Batch write items (put/delete)
   */
  async batchWrite(items: Array<{ action: 'put' | 'delete'; item?: any; key?: { pk: string; sk: string } }>): Promise<void> {
    try {
      const requestItems = items.map(({ action, item, key }) => {
        if (action === 'put' && item) {
          return { PutRequest: { Item: item } };
        } else if (action === 'delete' && key) {
          return { DeleteRequest: { Key: { PK: key.pk, SK: key.sk } } };
        }
        throw new Error('Invalid batch write item');
      });

      const command = new BatchWriteCommand({
        RequestItems: {
          [this.tableName]: requestItems,
        },
      });

      await this.client.send(command);
      logger.debug('Batch write completed', { itemCount: items.length });
    } catch (error) {
      logger.error('DynamoDB batchWrite failed', error as Error, { itemCount: items.length });
      throw error;
    }
  }

  /**
   * Transaction write
   */
  async transactWrite(items: Array<{
    action: 'put' | 'update' | 'delete';
    pk: string;
    sk: string;
    item?: any;
    updates?: any;
    conditions?: string;
  }>): Promise<void> {
    try {
      const transactItems = items.map(({ action, pk, sk, item, updates, conditions }) => {
        if (action === 'put' && item) {
          return {
            Put: {
              TableName: this.tableName,
              Item: item,
              ConditionExpression: conditions,
            },
          };
        } else if (action === 'update' && updates) {
          const updateExpressions: string[] = [];
          const expressionAttributeNames: any = {};
          const expressionAttributeValues: any = {};

          Object.keys(updates).forEach((key, index) => {
            const attrName = `#attr${index}`;
            const attrValue = `:val${index}`;
            
            updateExpressions.push(`${attrName} = ${attrValue}`);
            expressionAttributeNames[attrName] = key;
            expressionAttributeValues[attrValue] = updates[key];
          });

          return {
            Update: {
              TableName: this.tableName,
              Key: { PK: pk, SK: sk },
              UpdateExpression: `SET ${updateExpressions.join(', ')}`,
              ExpressionAttributeNames: expressionAttributeNames,
              ExpressionAttributeValues: expressionAttributeValues,
              ConditionExpression: conditions,
            },
          };
        } else if (action === 'delete') {
          return {
            Delete: {
              TableName: this.tableName,
              Key: { PK: pk, SK: sk },
              ConditionExpression: conditions,
            },
          };
        }
        throw new Error('Invalid transaction item');
      });

      const command = new TransactWriteCommand({
        TransactItems: transactItems,
      });

      await this.client.send(command);
      logger.debug('Transaction write completed', { itemCount: items.length });
    } catch (error) {
      logger.error('DynamoDB transactWrite failed', error as Error, { itemCount: items.length });
      throw error;
    }
  }
}

// Singleton instance
let dynamoDBService: DynamoDBService;

export function getDynamoDBService(): DynamoDBService {
  if (!dynamoDBService) {
    dynamoDBService = new DynamoDBService();
  }
  return dynamoDBService;
}