import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from 'src/events/events.entity';
import { EventsModule } from 'src/events/events.module';
import { Subscription } from 'src/subscriptions/subscriptions.entity';
import { SubscriptionsModule } from 'src/subscriptions/subscriptions.module';
import { User } from 'src/users/user.entity';
import { UsersModule } from 'src/users/users.module';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';

@Module({
  imports: [
    EventsModule,
    SubscriptionsModule,
    UsersModule,
    TypeOrmModule.forFeature([User, Event, Subscription]),
  ],
  providers: [AdminService],
  controllers: [AdminController],
  exports: [AdminService],
})
export class AdminModule {}
