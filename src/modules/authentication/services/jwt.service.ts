import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../../../core/config/config";

export class JwtService {
	generateToken(userId: string) {
		return jwt.sign({ id: userId }, env.JWT_SECRET, {
			expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
		});
	}
}
