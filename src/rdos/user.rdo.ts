import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

extendZodWithOpenApi(z);

const userRdo = z
	.object({
		id: z.uuid(),
		email: z.email(),
		createdAt: z.date(),
		updatedAt: z.date(),
	})
	.openapi("UserRdo", { description: "User Rdo" });

export type UserRdo = z.infer<typeof userRdo>;

export const userResponseRdo = z
	.object({
		data: userRdo,
	})
	.openapi("UserResponseRdo", { description: "User Response Rdo" });
