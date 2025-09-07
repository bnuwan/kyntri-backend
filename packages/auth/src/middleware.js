"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withAuthAndPermission = exports.withAuth = exports.createAuthMiddleware = exports.AuthMiddleware = void 0;
const jwt_verifier_1 = require("./jwt-verifier");
const authorization_1 = require("./authorization");
class AuthMiddleware {
    constructor(config) {
        this.jwtVerifier = new jwt_verifier_1.KyntriJwtVerifier(config);
        this.authorization = new authorization_1.Authorization();
    }
    /**
     * Middleware to authenticate and authorize API requests
     */
    authenticate() {
        return (handler) => {
            return async (event) => {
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
                    };
                    // Call the actual handler
                    return await handler(authenticatedEvent);
                }
                catch (error) {
                    console.error('Authentication error:', error);
                    return this.unauthorizedResponse(error instanceof Error ? error.message : 'Authentication failed');
                }
            };
        };
    }
    /**
     * Middleware to check specific permissions
     */
    authorize(resource, action) {
        return (handler) => {
            return async (event) => {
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
                }
                catch (error) {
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
        return (handler) => {
            return async (event) => {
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
    compose(...middlewares) {
        return (handler) => {
            return middlewares.reduceRight((acc, middleware) => middleware(acc), handler);
        };
    }
    unauthorizedResponse(message) {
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
    forbiddenResponse(message) {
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
exports.AuthMiddleware = AuthMiddleware;
// Helper function to create configured middleware instance
function createAuthMiddleware(config) {
    return new AuthMiddleware(config);
}
exports.createAuthMiddleware = createAuthMiddleware;
// Pre-configured middleware functions
function withAuth(config) {
    const middleware = createAuthMiddleware(config);
    return middleware.compose(middleware.authenticate(), middleware.validateTenant());
}
exports.withAuth = withAuth;
function withAuthAndPermission(config, resource, action) {
    const middleware = createAuthMiddleware(config);
    return middleware.compose(middleware.authenticate(), middleware.validateTenant(), middleware.authorize(resource, action));
}
exports.withAuthAndPermission = withAuthAndPermission;
//# sourceMappingURL=middleware.js.map