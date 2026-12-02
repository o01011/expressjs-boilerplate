import type { KnipConfig } from "knip";

const config: KnipConfig = {
	$schema: "https://unpkg.com/knip@6/schema.json",
	ignoreDependencies: ["@prisma/client", "@faker-js/faker"],
	ignoreFiles: ["src/core/middlewares/authentication.middleware.ts", "src/core/types/response.type.ts"],
};

export default config;
