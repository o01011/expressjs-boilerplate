import bcrypt from "bcrypt";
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

		const user = await this.authenticationRepository.signUp(email, hashedPassword);

		return this.jwtService.generateToken(user.id);
	}

	async signIn(email: string, password: string) {
		const user = await this.authenticationRepository.findByEmail(email);

		if (!user || !(await bcrypt.compare(password, user.password))) {
			throw new Error("Invalid credentials");
		}

		return this.jwtService.generateToken(user.id);
	}
}
