import type { Request, Response } from "express";

export type ApiError = {
	code: string;
	message: string;
	details?: Record<string, string[]>;
	requestId?: string;
};

export type ApiResponse<T> = {
	data: T | null;
	error: ApiError | null;
	pagination: null;
	path: string;
	timestamp: string;
	statusCode: number;
	statusMessage: string;
};

export const apiResponse = <T>(req: Request, res: Response, body: T | ApiError): ApiResponse<T> => {
	const statusCode = res.statusCode || 200;
	const failed = statusCode >= 400;

	return {
		data: failed ? null : (body as T),
		error: failed ? (body as ApiError) : null,
		pagination: null,
		path: req.originalUrl,
		timestamp: new Date().toISOString(),
		statusCode,
		statusMessage: failed ? "Error" : "Success",
	};
};
