import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { BullModule } from '@nestjs/bull';
import { NotificationsProcessor } from './send-notifications.processor';
import { EmailMailing } from './mailing/email.mailing';
import { TelegramMailing } from './mailing/telegram.mailing';
import { PinoLogger } from 'nestjs-pino';

@Module({
  imports: [BullModule.registerQueue({ name: 'send-notifications' })],
  providers: [
    NotificationsService,
    NotificationsProcessor,
    EmailMailing,
    TelegramMailing,
  ],
  exports: [NotificationsService],
})
export class NotificationsModule {}
