import type { NextFunction, Request, Response } from "express";

export const errorHandler = (err: Error & { statusCode: number; code: string }, req: Request, res: Response, _next: NextFunction) => {
	const statusCode = err.statusCode;
	const code = err.code;
	const name = err.name;
	const message = err.message;
	const requestId = req.headers["x-request-id"] as string;

	console.error(err.stack);

	res.status(statusCode).json({
		error: {
			statusCode,
			code,
			name,
			message,
			requestId,
		},
	});
};
