import bcrypt from "bcrypt";
import { db } from "../core/db/db";

const USER_COUNT = 20;

const main = async () => {
	const password = await bcrypt.hash("password", 10);

	await db.$transaction(async (tx) => {
		await tx.user.deleteMany();

		await Promise.all(
			Array.from({ length: USER_COUNT }, (_, index) =>
				tx.user.create({
					data: {
						email: `user${index}@example.com`,
						password,
					},
				}),
			),
		);
	});

	console.info(`Seeded ${USER_COUNT} users.`);
};

main()
	.catch((error: unknown) => {
		console.error("Seed failed", error);
		process.exitCode = 1;
	})
	.finally(async () => {
		await db.$disconnect();
	});
