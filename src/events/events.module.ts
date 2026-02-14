import { Module } from '@nestjs/common';
import { EventsService } from './events.service';
import { EventsController } from './events.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { BullModule } from '@nestjs/bull';
import { Event } from './events.entity';
import { EventsCleanupCron } from './events-expired-cleanup.cron';
import { EventsCleanupProcessor } from './events-expired-cleanup.processor';

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'events-expired-cleanup' },
      { name: 'import-events' },
    ),
    TypeOrmModule.forFeature([Event]),
  ],
  providers: [EventsService, EventsCleanupCron, EventsCleanupProcessor],
  controllers: [EventsController],
  exports: [EventsService],
})
export class EventsModule {}
