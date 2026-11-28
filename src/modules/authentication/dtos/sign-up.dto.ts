import z from "zod";

export const signUpDto = z
	.object({
		email: z.email(),
		password: z.string(),
	})
	.openapi("SignUpDto", { description: "" });
