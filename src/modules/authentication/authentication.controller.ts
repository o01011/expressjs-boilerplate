import type { CookieOptions, NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { env } from "../../core/config/config";
import { Environments } from "../../core/consts/environments.const";
import { AuthenticationService } from "./services/authentication.service";

const cookieOptions: CookieOptions = {
	httpOnly: true,
	maxAge: 24 * 60 * 60 * 1000,
	sameSite: "none",
	secure: env.NODE_ENV === Environments.PRODUCTION,
};

const authenticationService = new AuthenticationService();

export class AuthenticationController {
	private readonly authenticationService: AuthenticationService;

	constructor() {
		this.authenticationService = authenticationService;
	}

	async signUp(req: Request, res: Response, next: NextFunction) {
		const { email, password } = req.body;
		try {
			const { accessToken, refreshToken } = await this.authenticationService.signUp(email, password);
			res.cookie("jwt", refreshToken, cookieOptions).status(StatusCodes.CREATED).send({ accessToken });
		} catch (err) {
			next(err);
		}
	}

	async signIn(req: Request, res: Response, next: NextFunction) {
		const { email, password } = req.body;
		try {
			const { accessToken, refreshToken } = await this.authenticationService.signIn(email, password);
			res.cookie("jwt", refreshToken, cookieOptions).status(StatusCodes.OK).send({ accessToken });
		} catch (err) {
			next(err);
		}
	}

	async refresh(req: Request, res: Response, next: NextFunction) {
		try {
			const { accessToken } = await this.authenticationService.refresh(req.cookies.jwt);
			res.status(StatusCodes.OK).send({ accessToken });
		} catch (err) {
			next(err);
		}
	}

	async logout(req: Request, res: Response, next: NextFunction) {
		try {
			const refreshToken = req.cookies.jwt;

			if (!refreshToken) {
				res.sendStatus(StatusCodes.NO_CONTENT);
				return;
			}

			await this.authenticationService.logout(req.cookies.jwt);

			res.clearCookie("jwt", cookieOptions).sendStatus(StatusCodes.NO_CONTENT);
		} catch (err) {
			next(err);
		}
	}
}
