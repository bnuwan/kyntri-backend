export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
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

export class Logger {
  private level: LogLevel;
  private context: LogContext;

  constructor(level: LogLevel = LogLevel.INFO, defaultContext: LogContext = {}) {
    this.level = level;
    this.context = defaultContext;
  }

  private shouldLog(level: LogLevel): boolean {
    return level >= this.level;
  }

  private formatLogEntry(level: LogLevel, message: string, context?: LogContext, error?: Error): LogEntry {
    const entry: LogEntry = {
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

  private log(level: LogLevel, message: string, context?: LogContext, error?: Error): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const entry = this.formatLogEntry(level, message, context, error);
    
    // In Lambda, we use console.log for CloudWatch
    console.log(JSON.stringify(entry));
  }

  debug(message: string, context?: LogContext): void {
    this.log(LogLevel.DEBUG, message, context);
  }

  info(message: string, context?: LogContext): void {
    this.log(LogLevel.INFO, message, context);
  }

  warn(message: string, context?: LogContext): void {
    this.log(LogLevel.WARN, message, context);
  }

  error(message: string, error?: Error, context?: LogContext): void {
    this.log(LogLevel.ERROR, message, context, error);
  }

  // Helper methods for common operations
  auditLog(operation: string, entityType: string, entityId: string, context?: LogContext): void {
    this.info(`Audit: ${operation}`, {
      ...context,
      operation,
      entityType,
      entityId,
      audit: true,
    });
  }

  securityLog(event: string, context?: LogContext): void {
    this.warn(`Security: ${event}`, {
      ...context,
      security: true,
    });
  }

  performanceLog(operation: string, duration: number, context?: LogContext): void {
    this.info(`Performance: ${operation} completed in ${duration}ms`, {
      ...context,
      operation,
      duration,
      performance: true,
    });
  }

  // Create a child logger with additional context
  child(additionalContext: LogContext): Logger {
    return new Logger(this.level, { ...this.context, ...additionalContext });
  }

  // Set log level at runtime
  setLevel(level: LogLevel): void {
    this.level = level;
  }
}

// Singleton logger instance
let defaultLogger: Logger;

export function createLogger(level?: LogLevel, context?: LogContext): Logger {
  const logLevel = level || getLogLevelFromEnv();
  return new Logger(logLevel, context);
}

export function getDefaultLogger(): Logger {
  if (!defaultLogger) {
    defaultLogger = createLogger();
  }
  return defaultLogger;
}

function getLogLevelFromEnv(): LogLevel {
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
export function measureTime<T>(
  logger: Logger,
  operation: string,
  fn: () => T | Promise<T>,
  context?: LogContext
): T | Promise<T> {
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
    } else {
      const duration = Date.now() - start;
      logger.performanceLog(operation, duration, context);
      return result;
    }
  } catch (error) {
    const duration = Date.now() - start;
    logger.error(`${operation} failed after ${duration}ms`, error as Error, context);
    throw error;
  }
}