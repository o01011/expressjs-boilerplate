import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import z from "zod";

extendZodWithOpenApi(z);

export const accessTokenRdo = z
	.object({
		accessToken: z.string(),
	})
	.openapi("AccessTokenRdo");
