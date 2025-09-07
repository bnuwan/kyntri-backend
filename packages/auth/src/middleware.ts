import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { KyntriJwtVerifier } from './jwt-verifier';
import { Authorization } from './authorization';
import { AuthContext } from '@kyntri/types';

export interface AuthenticatedEvent extends Omit<APIGatewayProxyEvent, 'pathParameters' | 'queryStringParameters'> {
  auth: AuthContext;
  pathParameters: { [name: string]: string } | null;
  queryStringParameters: { [name: string]: string } | null;
}

export type AuthenticatedHandler = (
  event: AuthenticatedEvent
) => Promise<APIGatewayProxyResult>;

export interface AuthMiddlewareConfig {
  userPoolId: string;
  clientId: string;
  tokenUse?: 'access' | 'id';
}

export class AuthMiddleware {
  private jwtVerifier: KyntriJwtVerifier;
  private authorization: Authorization;

  constructor(config: AuthMiddlewareConfig) {
    this.jwtVerifier = new KyntriJwtVerifier(config);
    this.authorization = new Authorization();
  }

  /**
   * Middleware to authenticate and authorize API requests
   */
  authenticate() {
    return (handler: AuthenticatedHandler) => {
      return async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
        try {
          // Extract token from Authorization header
          const authHeader = event.headers.Authorization || event.headers.authorization;
          if (!authHeader) {
            return this.unauthorizedResponse('Missing Authorization header');
          }

          // Authenticate token and create auth context
          const authContext = await this.jwtVerifier.authenticate(authHeader);
          
          // Validate tenant matches header (if provided)
          const tenantIdHeader = event.headers['X-Tenant-Id'] || event.headers['x-tenant-id'];
          if (tenantIdHeader && tenantIdHeader !== authContext.tenantId) {
            return this.forbiddenResponse('Tenant ID mismatch');
          }

          // Add auth context to event
          const authenticatedEvent = {
            ...event,
            auth: authContext,
          } as AuthenticatedEvent;

          // Call the actual handler
          return await handler(authenticatedEvent);
        } catch (error) {
          console.error('Authentication error:', error);
          return this.unauthorizedResponse(error instanceof Error ? error.message : 'Authentication failed');
        }
      };
    };
  }

  /**
   * Middleware to check specific permissions
   */
  authorize(resource: string, action: string) {
    return (handler: AuthenticatedHandler) => {
      return async (event: AuthenticatedEvent): Promise<APIGatewayProxyResult> => {
        try {
          if (!event.auth) {
            return this.unauthorizedResponse('Authentication required');
          }

          // Extract relevant IDs from path parameters or body
          const siteId = event.pathParameters?.siteId || event.queryStringParameters?.siteId;
          const resourceId = event.pathParameters?.id;

          // Check permissions
          const hasPermission = this.authorization.hasPermission(event.auth, {
            resource,
            action,
            siteId,
            tenantId: event.auth.tenantId,
            resourceId,
          });

          if (!hasPermission) {
            return this.forbiddenResponse('Insufficient permissions');
          }

          return await handler(event);
        } catch (error) {
          console.error('Authorization error:', error);
          return this.forbiddenResponse(error instanceof Error ? error.message : 'Authorization failed');
        }
      };
    };
  }

  /**
   * Middleware to validate tenant isolation
   */
  validateTenant() {
    return (handler: AuthenticatedHandler) => {
      return async (event: AuthenticatedEvent): Promise<APIGatewayProxyResult> => {
        if (!event.auth) {
          return this.unauthorizedResponse('Authentication required');
        }

        // Ensure all operations are scoped to the user's tenant
        // This is enforced at the data layer, but we validate here too
        const tenantId = event.auth.tenantId;
        if (!tenantId) {
          return this.forbiddenResponse('No tenant associated with user');
        }

        return await handler(event);
      };
    };
  }

  /**
   * Utility method to combine multiple middleware functions
   */
  compose(...middlewares: Array<(handler: AuthenticatedHandler) => AuthenticatedHandler>) {
    return (handler: AuthenticatedHandler) => {
      return middlewares.reduceRight((acc, middleware) => middleware(acc), handler);
    };
  }

  private unauthorizedResponse(message: string): APIGatewayProxyResult {
    return {
      statusCode: 401,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Credentials': true,
      },
      body: JSON.stringify({
        error: {
          type: 'UNAUTHORIZED',
          title: 'Authentication Required',
          status: 401,
          detail: message,
        },
      }),
    };
  }

  private forbiddenResponse(message: string): APIGatewayProxyResult {
    return {
      statusCode: 403,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Credentials': true,
      },
      body: JSON.stringify({
        error: {
          type: 'FORBIDDEN',
          title: 'Access Denied',
          status: 403,
          detail: message,
        },
      }),
    };
  }
}

// Helper function to create configured middleware instance
export function createAuthMiddleware(config: AuthMiddlewareConfig): AuthMiddleware {
  return new AuthMiddleware(config);
}

// Pre-configured middleware functions
export function withAuth(config: AuthMiddlewareConfig) {
  const middleware = createAuthMiddleware(config);
  return middleware.compose(
    middleware.authenticate(),
    middleware.validateTenant()
  );
}

export function withAuthAndPermission(config: AuthMiddlewareConfig, resource: string, action: string) {
  const middleware = createAuthMiddleware(config);
  return middleware.compose(
    middleware.authenticate(),
    middleware.validateTenant(),
    middleware.authorize(resource, action)
  );
}