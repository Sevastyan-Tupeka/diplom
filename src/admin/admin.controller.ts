import {
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { UsersService } from 'src/users/users.service';
import { EventsService } from 'src/events/events.service';
import { SubscriptionsService } from 'src/subscriptions/subscriptions.service';
import { AdminGuard } from 'src/common/guards/admin.guard';

@Controller('admin')
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
    private readonly usersService: UsersService,
    private readonly eventsService: EventsService,
    private readonly subscriptionsService: SubscriptionsService,
  ) {}

  @Get('statistics')
  getStatistics() {
    return this.adminService.getStatistics();
  }

  @Delete('remove/event/:id')
  async removeEvent(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.eventsService.remove(id);
  }

  @Delete('remove/user/:id')
  async removeUser(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.usersService.remove(id);
  }

  @Delete('remove/subscription/:id')
  async removeSubscription(@Param('id', new ParseUUIDPipe()) id: string) {
    this.subscriptionsService.remove(id);
  }
}
