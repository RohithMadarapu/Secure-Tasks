import { Injectable } from '@nestjs/common';
import pino from 'pino';

const logger = pino({ transport: { target: 'pino-pretty' } });

@Injectable()
export class AuditService {
  log(entry: any) { logger.info({ audit: true, ...entry }); }
  async list(orgIdPrefix: string) {
    // For simplicity, return a stub. In production, read from file/db.
    return [{ ts: new Date().toISOString(), msg: 'audit log stub', orgPathPrefix: orgIdPrefix }];
  }
}
