"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.measureTime = exports.getDefaultLogger = exports.createLogger = exports.Logger = exports.LogLevel = void 0;
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["DEBUG"] = 0] = "DEBUG";
    LogLevel[LogLevel["INFO"] = 1] = "INFO";
    LogLevel[LogLevel["WARN"] = 2] = "WARN";
    LogLevel[LogLevel["ERROR"] = 3] = "ERROR";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
class Logger {
    constructor(level = LogLevel.INFO, defaultContext = {}) {
        this.level = level;
        this.context = defaultContext;
    }
    shouldLog(level) {
        return level >= this.level;
    }
    formatLogEntry(level, message, context, error) {
        const entry = {
            timestamp: new Date().toISOString(),
            level: LogLevel[level],
            message,
            context: { ...this.context, ...context },
        };
        if (error) {
            entry.error = {
                name: error.name,
                message: error.message,
                stack: error.stack,
            };
        }
        return entry;
    }
    log(level, message, context, error) {
        if (!this.shouldLog(level)) {
            return;
        }
        const entry = this.formatLogEntry(level, message, context, error);
        // In Lambda, we use console.log for CloudWatch
        console.log(JSON.stringify(entry));
    }
    debug(message, context) {
        this.log(LogLevel.DEBUG, message, context);
    }
    info(message, context) {
        this.log(LogLevel.INFO, message, context);
    }
    warn(message, context) {
        this.log(LogLevel.WARN, message, context);
    }
    error(message, error, context) {
        this.log(LogLevel.ERROR, message, context, error);
    }
    // Helper methods for common operations
    auditLog(operation, entityType, entityId, context) {
        this.info(`Audit: ${operation}`, {
            ...context,
            operation,
            entityType,
            entityId,
            audit: true,
        });
    }
    securityLog(event, context) {
        this.warn(`Security: ${event}`, {
            ...context,
            security: true,
        });
    }
    performanceLog(operation, duration, context) {
        this.info(`Performance: ${operation} completed in ${duration}ms`, {
            ...context,
            operation,
            duration,
            performance: true,
        });
    }
    // Create a child logger with additional context
    child(additionalContext) {
        return new Logger(this.level, { ...this.context, ...additionalContext });
    }
    // Set log level at runtime
    setLevel(level) {
        this.level = level;
    }
}
exports.Logger = Logger;
// Singleton logger instance
let defaultLogger;
function createLogger(level, context) {
    const logLevel = level || getLogLevelFromEnv();
    return new Logger(logLevel, context);
}
exports.createLogger = createLogger;
function getDefaultLogger() {
    if (!defaultLogger) {
        defaultLogger = createLogger();
    }
    return defaultLogger;
}
exports.getDefaultLogger = getDefaultLogger;
function getLogLevelFromEnv() {
    const envLevel = process.env.LOG_LEVEL?.toUpperCase();
    switch (envLevel) {
        case 'DEBUG':
            return LogLevel.DEBUG;
        case 'INFO':
            return LogLevel.INFO;
        case 'WARN':
            return LogLevel.WARN;
        case 'ERROR':
            return LogLevel.ERROR;
        default:
            return LogLevel.INFO;
    }
}
// Helper function to measure execution time
function measureTime(logger, operation, fn, context) {
    const start = Date.now();
    try {
        const result = fn();
        if (result instanceof Promise) {
            return result
                .then((value) => {
                const duration = Date.now() - start;
                logger.performanceLog(operation, duration, context);
                return value;
            })
                .catch((error) => {
                const duration = Date.now() - start;
                logger.error(`${operation} failed after ${duration}ms`, error, context);
                throw error;
            });
        }
        else {
            const duration = Date.now() - start;
            logger.performanceLog(operation, duration, context);
            return result;
        }
    }
    catch (error) {
        const duration = Date.now() - start;
        logger.error(`${operation} failed after ${duration}ms`, error, context);
        throw error;
    }
}
exports.measureTime = measureTime;
//# sourceMappingURL=logger.js.map