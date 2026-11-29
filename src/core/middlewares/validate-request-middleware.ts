import type { NextFunction, Request, Response } from "express";
import z, { ZodError } from "zod";

export const validateRequestHandler = (schema: z.ZodObject) => {
	return (req: Request, _res: Response, next: NextFunction) => {
		try {
			schema.parse(req.body);
			next();
		} catch (e) {
			if (e instanceof ZodError) {
				next(e.message);
			}
		}
	};
};
