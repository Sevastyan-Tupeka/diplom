import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';
import { NotificationJob } from './notifications-type';
import { TelegramMailing } from './mailing/telegram.mailing';
import { EmailMailing } from './mailing/email.mailing';

@Processor('send-notifications')
export class NotificationsProcessor {
  constructor(
    private readonly telegramMailing: TelegramMailing,
    private readonly emailMailing: EmailMailing,
  ) {}
  @Process('send-notification-subscribe')
  async sendNotificationSubscribe(job: Job<NotificationJob>) {
    const { userName, eventTitle } = job.data;

    await job.log(`User ${userName} is subscribed on event: ${eventTitle}`);
    this.telegramMailing.send(
      `User ${userName} is subscribed on event: ${eventTitle}`,
    );
    this.emailMailing.send(
      `User ${userName} is subscribed on event: ${eventTitle}`,
    );
  }

  @Process('send-notification-unsubscribed')
  async sendNotificationUnsubscribe(job: Job<NotificationJob>) {
    const { userName, eventTitle } = job.data;

    await job.log(`User ${userName} is unsubscribed on event: ${eventTitle}`);
    this.telegramMailing.send(
      `User ${userName} is unsubscribed on event: ${eventTitle}`,
    );
    this.emailMailing.send(
      `User ${userName} is unsubscribed on event: ${eventTitle}`,
    );
  }
}
