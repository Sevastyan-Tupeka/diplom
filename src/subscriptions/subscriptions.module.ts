import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubscriptionsService } from './subscriptions.service';
import { Subscription } from './subscriptions.entity';
import { SubscriptionsController } from './subscriptions.controller';
import { UsersModule } from 'src/users/users.module';
import { EventsModule } from 'src/events/events.module';
import { BullModule } from '@nestjs/bull';
import { NotificationsModule } from 'src/notifications/notifications.module';
import { StatsProcessor } from './recalculate-stats.processor';

@Module({
  imports: [
    TypeOrmModule.forFeature([Subscription]),
    BullModule.registerQueue({ name: 'recalculate-stats' }),
    UsersModule,
    EventsModule,
    NotificationsModule,
  ],
  providers: [SubscriptionsService, StatsProcessor],
  controllers: [SubscriptionsController],
  exports: [SubscriptionsService],
})
export class SubscriptionsModule {}
