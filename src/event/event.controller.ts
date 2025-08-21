import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { DomainDto } from './event.dto';
import { EventService } from './event.service';

const SPLIT_SEP = /[.,|-]+/; // Choose your own separator for the hierarchical partition key

@Controller('event')
export class EventController {
  constructor(private readonly domain: EventService) {}

  @Get()
  async getEvents() {
    return await this.domain.getEvents();
  }

  @Get(':type/:id')
  async getEvent(@Param('id') id: string, @Param('type') type: string) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const event = await this.domain.getEvent(id, type.split(SPLIT_SEP));
    if (event === undefined) {
      throw new NotFoundException('Event not found');
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return event;
  }

  @Post()
  async createEvent(@Body() eventDto: DomainDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return await this.domain.create(eventDto);
  }

  @Delete(':type/:id')
  async deleteEvent(@Param('id') id: string, @Param('type') type: string) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return await this.domain.deleteEvent(id, type.split(SPLIT_SEP));
  }

  // @Put(':type/:id')
  // async updateEvent(
  //   @Param('id') id: string,
  //   @Param('type') type: string,
  //   @Body() eventDto: EventDTO,
  // ) {
  //   // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  //   return await this.events.updateEvent(id, type.split(SPLIT_SEP), eventDto);
  // }
}
