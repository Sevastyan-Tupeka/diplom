import { InjectQueue } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from 'src/events/events.entity';
import { Subscription } from 'src/subscriptions/subscriptions.entity';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    @InjectRepository(Event) private readonly eventRepo: Repository<Event>,
    @InjectRepository(Subscription)
    private readonly subscriptionRepo: Repository<Subscription>,
  ) {}

  async getStatistics() {
    const [users, events, subscriptions] = await Promise.all([
      this.userRepo.count(),
      this.eventRepo.count(),
      this.subscriptionRepo.count(),
    ]);

    return { users, events, subscriptions };
  }
}
