import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { JournalEntriesController } from './journal-entries/journal-entries.controller.js';
import { JournalEntriesService } from './journal-entries/journal-entries.service.js';
import { PrismaService } from './prisma.service.js';
import { AppService } from './app.service.js';

@Module({
  imports: [],
  controllers: [AppController, JournalEntriesController],
  providers: [AppService, PrismaService, JournalEntriesService],
})
export class AppModule {}
