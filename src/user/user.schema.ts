import { t } from "elysia";

export const createUserSchema = t.Object({
  name: t.String({ minLength: 1 }),
  email: t.String({ format: "email" }),
});

export const updateUserSchema = t.Partial(createUserSchema);

export const paramsSchema = t.Object({
  id: t.Numeric(),
});

export type CreateUserInput = typeof createUserSchema.static;
export type UpdateUserInput = typeof updateUserSchema.static;
