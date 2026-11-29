import { extendZodWithOpenApi, OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import { Router } from "express";
import z from "zod";
import { validateRequestHandler } from "../../core/middlewares/validate-request-middleware";
import { apiErrorRdo } from "../../rdos/api-error.rdo";
import { AuthenticationController } from "./authentication.controller";
import { signInDto } from "./dtos/sign-in.dto";
import { signUpDto } from "./dtos/sign-up.dto";
import { accessTokenRdo } from "./rdos/access-token.rdo";

extendZodWithOpenApi(z);

const authenticationController = new AuthenticationController();

export const authenticationOpenApiRegistry = new OpenAPIRegistry();
export const authenticationRouter = Router();

authenticationOpenApiRegistry.registerPath({
	method: "post",
	path: "/api/v1/authentication/sign-up",
	operationId: "signUp",
	tags: ["Authentication"],
	summary: "User Sign Up.",
	description: "Creates a user and returns an access token. The refresh token is set as an HttpOnly jwt cookie.",
	request: {
		body: {
			required: true,
			content: {
				"application/json": {
					schema: signUpDto,
				},
			},
		},
	},
	responses: {
		201: {
			description: "User created.",
			headers: z.object({
				"set-cookie": z.string().openapi({
					description: "jwt=<refreshToken>; Max-Age=86400; Path=/; HttpOnly; SameSite=None; Secure when NODE_ENV is production.",
				}),
			}),
			content: {
				"application/json": { schema: accessTokenRdo },
			},
		},
		400: {
			description: "Malformed JSON. error.code is INTERNAL_SERVER_ERROR.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
		413: {
			description: "JSON body exceeds 10mb. error.code is INTERNAL_SERVER_ERROR.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
		500: {
			description: "Invalid body or unexpected failure. error.code is INTERNAL_SERVER_ERROR. A duplicate email is error.code P2002.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
	},
});
authenticationRouter.post("/sign-up", validateRequestHandler(signUpDto), authenticationController.signUp.bind(authenticationController));

authenticationOpenApiRegistry.registerPath({
	method: "post",
	path: "/api/v1/authentication/sign-in",
	operationId: "signIn",
	tags: ["Authentication"],
	summary: "Sign In.",
	description: "Returns a access token.",
	request: {
		body: {
			required: true,
			content: {
				"application/json": {
					schema: signInDto,
				},
			},
		},
	},
	responses: {
		200: {
			description: "The requested user.",
			headers: z.object({
				"set-cookie": z.string().openapi({
					description: "jwt=<refreshToken>; Max-Age=86400; Path=/; HttpOnly; SameSite=None; Secure when NODE_ENV is production.",
				}),
			}),
			content: {
				"application/json": {
					schema: accessTokenRdo,
				},
			},
		},
		400: {
			description: "Malformed JSON. error.code is INTERNAL_SERVER_ERROR.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
		413: {
			description: "JSON body exceeds 10mb. error.code is INTERNAL_SERVER_ERROR.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
		500: {
			description:
				'Invalid body, invalid credentials, or unexpected failure. Invalid credentials keep error.code INTERNAL_SERVER_ERROR and set error.message to "Invalid credentials".',
			content: { "application/json": { schema: apiErrorRdo } },
		},
	},
});
authenticationRouter.post("/sign-in", validateRequestHandler(signInDto), authenticationController.signIn.bind(authenticationController));

authenticationOpenApiRegistry.registerPath({
	method: "post",
	path: "/api/v1/authentication/refresh",
	operationId: "refresh",
	tags: ["Authentication"],
	summary: "Refresh access token.",
	description: "Reads the jwt cookie and returns a new access token. Does not rotate the cookie.",
	request: {
		cookies: z.object({
			jwt: z.string().openapi({ description: "Refresh token." }),
		}),
	},
	responses: {
		200: {
			description: "New access token.",
			content: {
				"application/json": {
					schema: accessTokenRdo,
				},
			},
		},
		400: {
			description: "Malformed JSON body, if one was sent. error.code is INTERNAL_SERVER_ERROR.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
		500: {
			description:
				'Missing or rejected refresh token, or unexpected failure. error.code is INTERNAL_SERVER_ERROR. A rejected token sets error.message to "Forbidden".',
			content: { "application/json": { schema: apiErrorRdo } },
		},
	},
});
authenticationRouter.post("/refresh", authenticationController.refresh.bind(authenticationController));

authenticationOpenApiRegistry.registerPath({
	method: "post",
	path: "/api/v1/authentication/logout",
	operationId: "logout",
	tags: ["Authentication"],
	summary: "Log out.",
	description: "Clears the jwt cookie when it is present and returns no body.",
	request: {
		cookies: z.object({
			jwt: z.string().openapi({ description: "Refresh token, when the client still has one." }),
		}),
	},
	responses: {
		204: {
			description: "Logged out. Set-Cookie is present only when a jwt cookie was sent, and it clears that cookie.",
			headers: z.object({
				"set-cookie": z.string().optional(),
			}),
		},
		400: {
			description: "Malformed JSON body, if one was sent. error.code is INTERNAL_SERVER_ERROR.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
		500: {
			description: "Unexpected failure. error.code is INTERNAL_SERVER_ERROR.",
			content: { "application/json": { schema: apiErrorRdo } },
		},
	},
});
authenticationRouter.post("/logout", authenticationController.logout.bind(authenticationController));
