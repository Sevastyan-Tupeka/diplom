import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateDescription, UpdateEvent } from 'typeorm';
import { UpdateEventDto } from './dto/update-event.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('events')
export class EventsController {
  constructor(private readonly event: EventsService) {}

  @Get()
  async findAll() {
    return this.event.findAll();
  }

  @Get('enqueue')
  async enqueueImportEvents() {
    return this.event.enqueueImportEvents();
  }

  @Get(':id')
  async findId(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.event.findOne(id);
  }

  @Post('')
  async create(@Body() dto: CreateEventDto) {
    return this.event.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  async update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateEventDto,
  ) {
    return this.event.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.event.remove(id);
  }
}
