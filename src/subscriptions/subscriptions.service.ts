import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Subscription } from './subscriptions.entity';
import { User } from 'src/users/user.entity';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UsersService } from 'src/users/users.service';
import { EventsService } from 'src/events/events.service';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import { RecalculateStats } from './recalculate-stats.type';
import { NotificationsService } from 'src/notifications/notifications.service';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionRepo: Repository<Subscription>,
    private readonly usersService: UsersService,
    private readonly eventsService: EventsService,
    private readonly notificationsService: NotificationsService,
    @InjectQueue('recalculate-stats')
    private readonly statsQueue: Queue,
  ) {}

  async subscribe(dto: CreateSubscriptionDto) {
    const user = await this.usersService.findById(dto.userId);
    const event = await this.eventsService.findOne(dto.eventId);

    if (!user) {
      throw new NotFoundException('User not Found');
    }

    if (!event) {
      throw new NotFoundException('Event not Found');
    }

    const existing = await this.subscriptionRepo.findOne({
      where: { user: { id: user?.id }, event: { id: event?.id } },
    });

    if (existing) {
      throw new ConflictException('This user is subscriber');
    }

    await this.notificationsService.notifySubscribed({
      userName: user?.name,
      eventTitle: event.title,
    });

    const subscription = await this.subscriptionRepo.create({ user, event });

    const save = await this.subscriptionRepo.save(subscription);

    const countUsers = await this.subscriptionRepo.count({
      where: {
        event: { id: event.id },
        deletedAt: IsNull(),
      },
    });

    const countEvents = await this.subscriptionRepo.count({
      where: {
        user: { id: user.id },
        deletedAt: IsNull(),
      },
    });

    const recalculateStatistic: RecalculateStats = {
      userName: user.name,
      eventTitle: event.title,
      countUsers: countUsers,
      countEvents: countEvents,
    };

    await this.statsQueue.add(
      'recalculate-subscriptions',
      recalculateStatistic,
      {
        attempts: 3,
        backoff: 3000,
      },
    );

    return save;
  }
  async unsubscribe(dto: CreateSubscriptionDto) {
    const user = await this.usersService.findById(dto.userId);
    const event = await this.eventsService.findOne(dto.eventId);

    const subscription = await this.subscriptionRepo.findOne({
      where: { user: { id: dto.userId }, event: { id: dto.eventId } },
    });

    console.log(subscription);
    if (!subscription) {
      throw new NotFoundException('Subscription is not found');
    }

    await this.notificationsService.notifyUnsubscribed({
      userName: user?.name ?? '',
      eventTitle: event.title,
    });

    await this.subscriptionRepo.softDelete(subscription.id);

    const countUsers = await this.subscriptionRepo.count({
      where: {
        event: { id: event.id },
        deletedAt: IsNull(),
      },
    });

    const countEvents = await this.subscriptionRepo.count({
      where: {
        user: { id: user?.id },
        deletedAt: IsNull(),
      },
    });

    const recalculateStatistic: RecalculateStats = {
      userName: user?.name ?? '',
      eventTitle: event.title,
      countUsers: countUsers,
      countEvents: countEvents,
    };

    await this.statsQueue.add(
      'recalculate-subscriptions',
      recalculateStatistic,
      {
        attempts: 3,
        backoff: 3000,
      },
    );

    return { removed: true };
  }

  async remove(id: string) {
    await this.subscriptionRepo.softDelete(id);

    return { removed: true };
  }
}
