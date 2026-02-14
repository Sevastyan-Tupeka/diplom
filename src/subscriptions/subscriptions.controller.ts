import {
  Controller,
  Post,
  Delete,
  Get,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { User } from '../users/user.entity';
import { CurrentUser } from 'src/common/current-user-decorator';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';

@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly service: SubscriptionsService) {}

  @Post()
  subscribe(@Body() dto: CreateSubscriptionDto) {
    return this.service.subscribe(dto);
  }

  @Delete()
  unsubscribe(@Body() dto: CreateSubscriptionDto) {
    return this.service.unsubscribe(dto);
  }
}
