import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import z from "zod";

extendZodWithOpenApi(z);

export const signInDto = z
	.object({
		email: z.email(),
		password: z.string(),
	})
	.openapi("SignInDto", { description: "Sign in DTO." });
