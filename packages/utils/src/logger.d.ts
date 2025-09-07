export declare enum LogLevel {
    DEBUG = 0,
    INFO = 1,
    WARN = 2,
    ERROR = 3
}
export interface LogContext {
    correlationId?: string;
    userId?: string;
    tenantId?: string;
    siteId?: string;
    entityType?: string;
    entityId?: string;
    operation?: string;
    [key: string]: any;
}
export interface LogEntry {
    timestamp: string;
    level: string;
    message: string;
    context?: LogContext;
    error?: {
        name: string;
        message: string;
        stack?: string;
    };
}
export declare class Logger {
    private level;
    private context;
    constructor(level?: LogLevel, defaultContext?: LogContext);
    private shouldLog;
    private formatLogEntry;
    private log;
    debug(message: string, context?: LogContext): void;
    info(message: string, context?: LogContext): void;
    warn(message: string, context?: LogContext): void;
    error(message: string, error?: Error, context?: LogContext): void;
    auditLog(operation: string, entityType: string, entityId: string, context?: LogContext): void;
    securityLog(event: string, context?: LogContext): void;
    performanceLog(operation: string, duration: number, context?: LogContext): void;
    child(additionalContext: LogContext): Logger;
    setLevel(level: LogLevel): void;
}
export declare function createLogger(level?: LogLevel, context?: LogContext): Logger;
export declare function getDefaultLogger(): Logger;
export declare function measureTime<T>(logger: Logger, operation: string, fn: () => T | Promise<T>, context?: LogContext): T | Promise<T>;
//# sourceMappingURL=logger.d.ts.map