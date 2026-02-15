import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Event } from './events.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, LessThan, Repository } from 'typeorm';
import { UpdateEventDto } from './dto/update-event.dto';
import { InjectQueue } from '@nestjs/bull';
import bull from 'bull';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepo: Repository<Event>,
    @InjectQueue('import-events') private readonly importQueue: bull.Queue,
  ) {}

  async findAll() {
    return this.eventRepo.find({
      order: { createAt: 'DESC' },
    });
  }

  async enqueueImportEvents() {
    const job = await this.importQueue.add('importEvents');
    return job;
  }

  async findOne(id: string) {
    const task = await this.eventRepo.findOne({ where: { id } });

    if (!task) {
      throw new NotFoundException(`Event ${id} - not found`);
    }

    return task;
  }

  async create(dto: CreateEventDto) {
    if (!dto.title || !dto.description || !dto.endDate) {
      throw new BadRequestException(`Bad Request`);
    }

    const event = this.eventRepo.create({
      title: dto.title,
      description: dto.description,
      endDate: dto.endDate,
    });
    const savedEvent = await this.eventRepo.save(event);

    return savedEvent;
  }

  async update(id: string, dto: UpdateEventDto) {
    const event = await this.findOne(id);
    this.eventRepo.merge(event, {
      title: dto.title ?? event.title,
      description: dto.description ?? event.description,
    });

    return this.eventRepo.save(event);
  }

  async remove(id: string) {
    await this.eventRepo.softDelete(id);

    return { remove: true };
  }

  async cleanupExpiredEvents(): Promise<{ cleanupEvents: boolean }> {
    const now = new Date();

    const expiredEvents = await this.eventRepo.find({
      where: {
        endDate: LessThan(now),
        deletedAt: IsNull(),
      },
    });

    await this.eventRepo.softDelete(expiredEvents.map((event) => event.id));

    return { cleanupEvents: true };
  }
}
