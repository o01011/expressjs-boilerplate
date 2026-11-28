import { db } from "../../core/db/db";
import type { PrismaClient } from "../../prisma/generated/client";

export class AuthenticationRepository {
	private readonly db: PrismaClient;

	constructor() {
		this.db = db;
	}

	async signUp(email: string, hashedPassword: string) {
		return await this.db.user.create({
			data: {
				email,
				password: hashedPassword,
			},
		});
	}

	async findByEmail(email: string) {
		return await this.db.user.findUnique({
			where: { email },
		});
	}
}
