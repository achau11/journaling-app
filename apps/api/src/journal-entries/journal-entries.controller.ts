import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto.js';
import { JournalEntriesService } from './journal-entries.service.js';

@Controller('journal-entries')
export class JournalEntriesController {
    constructor(private readonly journalEntriesService: JournalEntriesService) { }

    @Post()
    create(@Body() body: CreateJournalEntryDto) {
        return this.journalEntriesService.create(body.content);
    }

    @Get()
    findAll() {
        return this.journalEntriesService.findAll();
    }
}