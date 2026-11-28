import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

extendZodWithOpenApi(z);

const createUserBodyDto = z
	.object({
		email: z.email(),
		password: z.string().min(6).max(255),
	})
	.openapi("CreateUserBodyDto", { description: "Create User Body Dto" });

const updateUserBodyDto = createUserBodyDto.partial().openapi("UpdateUserBodyDto", { description: "Update User Body Dto" });

const userIdParamsDto = z
	.object({
		id: z.uuid(),
	})
	.openapi("UserIdParamsDto", { description: "User Id Params Dto" });

export const createUserDto = z.object({
	body: createUserBodyDto,
});

export const updateUserDto = z.object({
	body: updateUserBodyDto,
	params: userIdParamsDto,
});

export const findUserDto = z.object({
	params: userIdParamsDto,
});

export const deleteUserDto = z.object({
	params: userIdParamsDto,
});

type CreateUserDto = z.infer<typeof createUserDto>["body"];
type UpdateUserDto = z.infer<typeof updateUserDto>["body"];
type FindUserById = z.infer<typeof findUserDto>["params"];
type DeleteUserById = z.infer<typeof deleteUserDto>["params"];

export type { CreateUserDto, DeleteUserById, FindUserById, UpdateUserDto };
