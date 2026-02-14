import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';
import { EventsService } from './events.service';
import { PinoLogger } from 'nestjs-pino';

@Processor('events-expired-cleanup')
export class EventsCleanupProcessor {
  constructor(
    private readonly eventsService: EventsService,
    private readonly logger: PinoLogger,
  ) {}

  @Process('cleanup-expired-events')
  async cleanupExpiredEvents(job: Job) {
    await this.eventsService.cleanupExpiredEvents();

    await job.log(`Cleaned expired events`);
    this.logger.info(`Cleaned expired events`);

    return {
      cleanupEvents: true,
    };
  }
}
