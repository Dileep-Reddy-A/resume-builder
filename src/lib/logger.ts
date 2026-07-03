/**
 * Structured logger.
 *
 * Wraps winston for production (JSON output, log levels, timestamps)
 * and falls back to pretty console output in development.
 *
 * Usage:
 *   import { logger } from '@/lib/logger'
 *   logger.info('Resume created', { resumeId, userId })
 *   logger.error('Payment failed', { error, sessionId })
 */

import { createLogger, format, transports } from "winston";
import { serverEnv } from "@/config/env";

const isDevelopment = serverEnv.NODE_ENV === "development";

export const logger = createLogger({
  level: isDevelopment ? "debug" : "info",
  format: isDevelopment
    ? format.combine(
        format.colorize(),
        format.timestamp({ format: "HH:mm:ss" }),
        format.printf(
          ({ level, message, timestamp, ...meta }) =>
            `${String(timestamp)} ${level}: ${String(message)}${
              Object.keys(meta).length > 0 ? " " + JSON.stringify(meta, null, 2) : ""
            }`,
        ),
      )
    : format.combine(format.timestamp(), format.errors({ stack: true }), format.json()),
  transports: [new transports.Console()],
});
