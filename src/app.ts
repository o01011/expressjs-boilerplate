import { OpenAPIRegistry, OpenApiGeneratorV3 } from "@asteasolutions/zod-to-openapi";
import cors from "cors";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { env } from "./core/config/config.ts";
import { errorMiddleware } from "./core/middlewares/error.middleware.ts";
import { loggerMiddleware } from "./core/middlewares/logger.middleware.ts";
import { notFoundHandlerMiddleware } from "./core/middlewares/not-found.middleware.ts";
import { requestIdMiddleware } from "./core/middlewares/request-id.middleware.ts";
import { authenticationOpenApiRegistry, authenticationRouter } from "./modules/authentication/authentication.route.ts";

const app = express();

app.use(
	cors({
		origin: "http://localhost:3000",
		methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
		credentials: true,
	}),
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(requestIdMiddleware);
app.use(loggerMiddleware);

const openApiRegistry = new OpenAPIRegistry([authenticationOpenApiRegistry]);
const openApiGenerator = new OpenApiGeneratorV3(openApiRegistry.definitions, {
	sortComponents: "alphabetically",
});
const openApiSpec = openApiGenerator.generateDocument({
	openapi: "3.0.0",
	info: {
		title: env.APP_NAME,
		version: "1.0.0",
		description: env.APP_DESCRIPTION,
	},
});

app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
app.use("/api/v1/authentication", authenticationRouter);

app.use(notFoundHandlerMiddleware);
app.use(errorMiddleware);

export default app;
