import type { KnipConfig } from "knip";

const config: KnipConfig = {
	$schema: "https://unpkg.com/knip@6/schema.json",
	ignoreDependencies: ["@prisma/client", "@faker-js/faker"],
	ignoreFiles: [
		"src/core/middlewares/authentication.middleware.ts",
		"src/core/utils/errors.util.ts",
		"src/dtos/user.dto.ts",
		"src/rdos/api-error.rdo.ts",
		"src/rdos/user.rdo.ts",
	],
};

export default config;
