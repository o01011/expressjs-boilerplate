import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../config/config";

export const authenticationMiddleware = (req: Request, res: Response, next: NextFunction) => {
	const token = req.headers.authorization?.split(" ")[1];

	if (!token) {
		return res.status(StatusCodes.UNAUTHORIZED).json({ message: "No token provided" });
	}

	try {
		const jwtSecret = env.JWT_ACCESS_SECRET;
		const decoded = jwt.verify(token, jwtSecret);

		if (typeof decoded === "object" && "id" in decoded) {
			res.locals["user"] = (decoded as JwtPayload)["id"];
			return next();
		} else {
			return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid token" });
		}
	} catch {
		return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid token" });
	}
};
