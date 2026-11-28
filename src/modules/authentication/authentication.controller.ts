import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AuthenticationService } from "./services/authentication.service";

const authenticationService = new AuthenticationService();

export class AuthenticationController {
	private readonly authenticationService: AuthenticationService;

	constructor() {
		this.authenticationService = authenticationService;
	}

	async signUp(req: Request, res: Response, next: NextFunction) {
		const { email, password } = req.body;
		try {
			const token = await this.authenticationService.signUp(email, password);
			res.status(StatusCodes.OK).json({ token });
		} catch (e) {
			next(e);
		}
	}

	async signIn(req: Request, res: Response, next: NextFunction) {
		const { email, password } = req.body;
		try {
			const token = await this.authenticationService.signIn(email, password);
			res.status(StatusCodes.OK).send(token);
		} catch (e) {
			next(e);
		}
	}
}
