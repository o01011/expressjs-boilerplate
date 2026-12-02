import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import z from "zod";

extendZodWithOpenApi(z);

export const signUpDto = z
	.object({
		email: z.email(),
		password: z.string(),
	})
	.openapi("SignUpDto", { description: "Sign up DTO." });
