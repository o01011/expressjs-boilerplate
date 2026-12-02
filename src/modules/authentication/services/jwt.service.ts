import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import { env } from "../../../core/config/config";
import { ForbiddenError } from "../../../core/utils/errors.util";

type TokenPayload = {
	id: string;
} & JwtPayload;

export class JwtService {
	generateTokens(userId: string) {
		const accessToken = jwt.sign({ id: userId }, env.JWT_ACCESS_SECRET, {
			expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"],
		});

		const refreshToken = jwt.sign({ id: userId }, env.JWT_ACCESS_SECRET, {
			expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"],
		});

		return { accessToken, refreshToken };
	}

	async verify(token: string, secret: string) {
		try {
			const decoded = jwt.verify(token, secret);

			if (typeof decoded === "object" && decoded !== null && "id" in decoded) {
				throw new ForbiddenError("Invalid credentials");
			}

			return decoded as TokenPayload;
		} catch {
			throw new ForbiddenError("Invalid credentials");
		}
	}
}
