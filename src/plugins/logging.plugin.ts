import { Plugin, Request, ResponseToolkit } from '@hapi/hapi';

interface RequestLog {
  id: string;
  method: string;
  path: string;
  query: string;
  payload?: any;
  timestamp: string;
  userAgent: string;
  ip: string;
}

interface ResponseLog extends RequestLog {
  statusCode: number;
  responseTime: number;
  error?: string;
  responseSize?: string | number;
}

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  gray: '\x1b[90m',
};

const formatDuration = (ms: number): string => {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
};

const getStatusColor = (statusCode: number): string => {
  if (statusCode >= 500) return colors.red;
  if (statusCode >= 400) return colors.yellow;
  if (statusCode >= 300) return colors.cyan;
  if (statusCode >= 200) return colors.green;
  return colors.white;
};

const getMethodColor = (method: string): string => {
  switch (method.toUpperCase()) {
    case 'GET': return colors.green;
    case 'POST': return colors.blue;
    case 'PUT': return colors.yellow;
    case 'DELETE': return colors.red;
    case 'PATCH': return colors.magenta;
    default: return colors.white;
  }
};

const loggingPlugin: Plugin<{}> = {
  name: 'request-logging',
  version: '1.0.0',
  register: async (server) => {
    server.ext('onRequest', (request, h) => {
      const startTime = process.hrtime.bigint();

      // Store start time on the request object
      (request as any).startTime = startTime;

      const requestLog: RequestLog = {
        id: request.info.id,
        method: request.method.toUpperCase(),
        path: request.path,
        query: Object.keys(request.query).length > 0 ? JSON.stringify(request.query) : '',
        payload: request.payload,
        timestamp: new Date().toISOString(),
        userAgent: request.headers['user-agent'] || '',
        ip: request.info.remoteAddress,
      };

      // Log incoming request
      console.log(
        `${colors.bright}${colors.cyan}[REQUEST]${colors.reset} ${colors.gray}${requestLog.timestamp}${colors.reset} ${getMethodColor(requestLog.method)}${requestLog.method}${colors.reset} ${requestLog.path}${requestLog.query ? `?${requestLog.query}` : ''} - ${requestLog.ip}`
      );

      return h.continue;
    });

    server.ext('onPreResponse', (request, h) => {
      const startTime = (request as any).startTime as bigint;
      const endTime = process.hrtime.bigint();
      const responseTimeMs = Number(endTime - startTime) / 1000000; // Convert to milliseconds

      const response = request.response;
      const statusCode = response instanceof Error ? 500 : (response as any).statusCode || 200;
      const isError = response instanceof Error || statusCode >= 400;

      const responseLog: ResponseLog = {
        id: request.info.id,
        method: request.method.toUpperCase(),
        path: request.path,
        query: Object.keys(request.query).length > 0 ? JSON.stringify(request.query) : '',
        timestamp: new Date().toISOString(),
        userAgent: request.headers['user-agent'] || '',
        ip: request.info.remoteAddress,
        statusCode,
        responseTime: responseTimeMs,
        error: isError ? (response instanceof Error ? response.message : 'Client Error') : undefined,
        responseSize: response && typeof response === 'object' && (response as any).source ?
          (() => {
            try {
              return JSON.stringify((response as any).source).length;
            } catch (e) {
              return 'circular reference';
            }
          })() : undefined,
      };

      // Log response
      const statusColor = getStatusColor(statusCode);
      const durationStr = formatDuration(responseTimeMs);

      console.log(
        `${colors.bright}${colors.magenta}[RESPONSE]${colors.reset} ${colors.gray}${responseLog.timestamp}${colors.reset} ${getMethodColor(responseLog.method)}${responseLog.method}${colors.reset} ${responseLog.path} ${statusColor}${statusCode}${colors.reset} - ${durationStr}${responseLog.responseSize ? ` (${responseLog.responseSize} bytes)` : ''}${responseLog.error ? ` - ${colors.red}ERROR: ${responseLog.error}${colors.reset}` : ''}`
      );

      return h.continue;
    });
  },
};

export default loggingPlugin;
