import winston from 'winston';
import { Request } from 'express';
export declare const getLogger: (name: string) => winston.Logger;
declare const defaultLogger: winston.Logger;
export default defaultLogger;
export interface RequestLogOptions {
    includeBody?: boolean;
    redactFields?: string[];
}
export declare const createRequestLog: (req: Request, options?: RequestLogOptions) => Record<string, unknown>;
export declare const createResponseLog: (status: number, meta?: Record<string, unknown>) => {
    meta?: Record<string, unknown> | undefined;
    status: number;
};
//# sourceMappingURL=logger.d.ts.map