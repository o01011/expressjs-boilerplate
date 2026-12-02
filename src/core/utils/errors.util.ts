import { StatusCodes } from "http-status-codes";

class AppError extends Error {
	public statusCode: number;
	public code: string;

	constructor(statusCode: number, message: string, code: string) {
		super(message);
		this.name = "AppError";
		this.statusCode = statusCode;
		this.code = code;
	}
}

export class ConflictError extends AppError {
	constructor(message: string) {
		super(StatusCodes.CONFLICT, message, "CONFLICT");
		this.name = "ConflictError";
	}
}

export class ForbiddenError extends AppError {
	constructor(message: string) {
		super(StatusCodes.FORBIDDEN, message, "FORBIDDEN");
		this.name = "ForbiddenError";
	}
}

export class NotFoundError extends AppError {
	constructor(message: string) {
		super(404, message, "NOT_FOUND");
		this.name = "NotFoundError";
	}
}
