import { db } from "../../core/db/db";
import type { PrismaClient } from "../../prisma/generated/client";
import type { UserUpdateInput } from "../../prisma/generated/models";

export class AuthenticationRepository {
	private readonly db: PrismaClient;

	constructor() {
		this.db = db;
	}

	async create(email: string, hashedPassword: string) {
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

	async findByRefreshToken(refreshToken: string) {
		return await this.db.user.findFirst({
			where: { refreshToken },
		});
	}

	async update(id: string, input: UserUpdateInput) {
		return await this.db.user.update({
			where: { id },
			data: input,
		});
	}
}
