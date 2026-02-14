import { Injectable } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class EmailMailing {
  constructor(private readonly logger: PinoLogger) {}
  async send(message: string) {
    await this.logger.info(message);
  }
}
