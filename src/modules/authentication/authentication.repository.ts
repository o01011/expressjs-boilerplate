import { db } from "../../core/db/db";

export class AuthenticationRepository {
	async signUp(email: string, hashedPassword: string) {
		return await db.user.create({
			data: {
				email,
				password: hashedPassword,
			},
		});
	}

	async findByEmail(email: string) {
		return await db.user.findUnique({
			where: { email },
		});
	}
}
