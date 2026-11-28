class AppError extends Error {
	public statusCode: number;
	public code?: string;
	constructor(statusCode: number, message: string, code?: string) {
		super(message);
		this.name = "AppError";
		this.statusCode = statusCode;
		this.code = code;
	}
}

export class NotFoundError extends AppError {
	constructor(resource: string, id: string) {
		super(404, `${resource} with id '${id}' not found`, "NOT_FOUND");
		this.name = "NotFoundError";
	}
}

export class ConflictError extends AppError {
	constructor(message: string) {
		super(409, message, "CONFLICT");
		this.name = "ConflictError";
	}
}
