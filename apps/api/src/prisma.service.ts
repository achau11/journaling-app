import { Injectable, Logger, OnApplicationShutdown, OnModuleInit } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from './generated/prisma/client.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnApplicationShutdown {
	constructor() {
		const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL})
		super({ adapter });
	}

	async onModuleInit(): Promise<void> {
		await this.$queryRaw`SELECT 1`
		Logger.log('PostgreSQL connection verified', PrismaService.name);
	}

	async onApplicationShutdown(): Promise<void> {
		await this.$disconnect();
	}
}