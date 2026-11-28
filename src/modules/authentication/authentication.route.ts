import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import { Router } from "express";
import { AuthenticationController } from "./authentication.controller";
import { AuthenticationRepository } from "./authentication.repository";
import { signInDto } from "./dtos/sign-in.dto";
import { signUpDto } from "./dtos/sign-up.dto";
import { AuthenticationService } from "./services/authentication.service";
import { JwtService } from "./services/jwt.service";

const authenticationController = new AuthenticationController(new AuthenticationService(new AuthenticationRepository(), new JwtService()));

export const authenticationOpenApiRegistry = new OpenAPIRegistry();
export const authenticationRouter = Router();

authenticationOpenApiRegistry.registerPath({
	method: "post",
	path: "/api/v1/authentication/sign-up",
	operationId: "signUp",
	tags: ["Authentication"],
	summary: "User Sign Up",
	description: "Returns a access token.",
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
		// 200: {
		// 	description: "The requested user",
		// 	content: { "application/json": { schema: userResponseRdo } },
		// },
		// 400: {
		// 	description: "The id is not a UUID. error.code is VALIDATION_ERROR.",
		// 	content: { "application/json": { schema: apiErrorRdo } },
		// },
		// 404: {
		// 	description: "No user exists with that id. error.code is NOT_FOUND.",
		// 	content: { "application/json": { schema: apiErrorRdo } },
		// },
		// 500: {
		// 	description: "Unexpected failure. error.code is INTERNAL_SERVER_ERROR.",
		// 	content: { "application/json": { schema: apiErrorRdo } },
		// },
	},
});
authenticationRouter.post("/sign-up", authenticationController.signUp.bind(authenticationController));

authenticationOpenApiRegistry.registerPath({
	method: "post",
	path: "/api/v1/authentication/sign-in",
	operationId: "signIn",
	tags: ["Authentication"],
	summary: "User Sign In",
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
		// 200: {
		// 	description: "The requested user",
		// 	content: { "application/json": { schema: userResponseRdo } },
		// },
		// 400: {
		// 	description: "The id is not a UUID. error.code is VALIDATION_ERROR.",
		// 	content: { "application/json": { schema: apiErrorRdo } },
		// },
		// 404: {
		// 	description: "No user exists with that id. error.code is NOT_FOUND.",
		// 	content: { "application/json": { schema: apiErrorRdo } },
		// },
		// 500: {
		// 	description: "Unexpected failure. error.code is INTERNAL_SERVER_ERROR.",
		// 	content: { "application/json": { schema: apiErrorRdo } },
		// },
	},
});
authenticationRouter.post("/sign-in", authenticationController.signIn.bind(authenticationController));
