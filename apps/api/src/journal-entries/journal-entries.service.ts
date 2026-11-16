import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';

@Injectable()
export class JournalEntriesService {
    constructor(private readonly prisma: PrismaService) { }

    create(content: string) {
        return this.prisma.journalEntry.create({
            data: { content }
        });
    }

    findAll() {
        return this.prisma.journalEntry.findMany({
            orderBy: [
                { createdAt: 'desc' },
                { id: 'desc' },
            ],
        });
    }
}