import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';
import { PinoLogger } from 'nestjs-pino';
import { RecalculateStats } from './recalculate-stats.type';

@Processor('recalculate-stats')
export class StatsProcessor {
  constructor(private readonly logger: PinoLogger) {}

  @Process('recalculate-subscriptions')
  async recalculateSubscriptions(job: Job<RecalculateStats>) {
    const { eventTitle, userName, countEvents, countUsers } = job.data;

    await this.logger.info(
      `Event ${eventTitle} has: ${countUsers} subscriptions; User ${userName} has: ${countEvents} subscriptions`,
    );
    await job.log(
      `Event ${eventTitle} has: ${countUsers} subscriptions; User ${userName} has: ${countEvents} subscriptions`,
    );
  }
}
