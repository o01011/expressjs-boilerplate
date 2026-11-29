import bcrypt from "bcrypt";
import { env } from "../../../core/config/config";
import { AuthenticationRepository } from "../authentication.repository";
import { JwtService } from "./jwt.service";

const authenticationRepository = new AuthenticationRepository();
const jwtService = new JwtService();

export class AuthenticationService {
	private readonly authenticationRepository: AuthenticationRepository;
	private readonly jwtService: JwtService;

	constructor() {
		this.authenticationRepository = authenticationRepository;
		this.jwtService = jwtService;
	}

	async signUp(email: string, password: string) {
		const hashedPassword = await bcrypt.hash(password, 10);

		const user = await this.authenticationRepository.create(email, hashedPassword);

		return this.jwtService.generateTokens(user.id);
	}

	async signIn(email: string, password: string) {
		const user = await this.authenticationRepository.findByEmail(email);

		if (!user || !(await bcrypt.compare(password, user.password))) {
			throw new Error("Invalid credentials");
		}

		return this.jwtService.generateTokens(user.id);
	}

	async refresh(refreshToken: string) {
		const user = await this.authenticationRepository.findByRefreshToken(refreshToken);

		if (!user) {
			throw new Error("Forbidden");
		}

		const decoded = await this.jwtService.verify(refreshToken, env.JWT_REFRESH_SECRET);

		if (decoded.id !== user.id) {
			throw new Error("Forbidden");
		}

		const { accessToken } = this.jwtService.generateTokens(user.id);

		return { accessToken };
	}

	async logout(refreshToken: string) {
		const user = await this.authenticationRepository.findByRefreshToken(refreshToken);

		if (user) {
			await this.authenticationRepository.update(user.id, { refreshToken: "" });
		}
	}
}
