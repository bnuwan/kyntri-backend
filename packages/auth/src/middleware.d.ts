import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { AuthContext } from '@kyntri/types';
export interface AuthenticatedEvent extends Omit<APIGatewayProxyEvent, 'pathParameters' | 'queryStringParameters'> {
    auth: AuthContext;
    pathParameters: {
        [name: string]: string;
    } | null;
    queryStringParameters: {
        [name: string]: string;
    } | null;
}
export type AuthenticatedHandler = (event: AuthenticatedEvent) => Promise<APIGatewayProxyResult>;
export interface AuthMiddlewareConfig {
    userPoolId: string;
    clientId: string;
    tokenUse?: 'access' | 'id';
}
export declare class AuthMiddleware {
    private jwtVerifier;
    private authorization;
    constructor(config: AuthMiddlewareConfig);
    /**
     * Middleware to authenticate and authorize API requests
     */
    authenticate(): (handler: AuthenticatedHandler) => (event: APIGatewayProxyEvent) => Promise<APIGatewayProxyResult>;
    /**
     * Middleware to check specific permissions
     */
    authorize(resource: string, action: string): (handler: AuthenticatedHandler) => (event: AuthenticatedEvent) => Promise<APIGatewayProxyResult>;
    /**
     * Middleware to validate tenant isolation
     */
    validateTenant(): (handler: AuthenticatedHandler) => (event: AuthenticatedEvent) => Promise<APIGatewayProxyResult>;
    /**
     * Utility method to combine multiple middleware functions
     */
    compose(...middlewares: Array<(handler: AuthenticatedHandler) => AuthenticatedHandler>): (handler: AuthenticatedHandler) => AuthenticatedHandler;
    private unauthorizedResponse;
    private forbiddenResponse;
}
export declare function createAuthMiddleware(config: AuthMiddlewareConfig): AuthMiddleware;
export declare function withAuth(config: AuthMiddlewareConfig): (handler: AuthenticatedHandler) => AuthenticatedHandler;
export declare function withAuthAndPermission(config: AuthMiddlewareConfig, resource: string, action: string): (handler: AuthenticatedHandler) => AuthenticatedHandler;
//# sourceMappingURL=middleware.d.ts.map