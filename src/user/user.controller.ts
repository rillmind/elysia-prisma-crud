import { Elysia } from "elysia";
import {
  findAll,
  findById,
  createOne,
  updateOne,
  deleteOne,
} from "./user.service";
import {
  createUserSchema,
  updateUserSchema,
  paramsSchema,
} from "./user.schema";

export const userController = new Elysia({ prefix: "/users" });

userController.get("/", findAll);

userController.get(
  "/:id",
  async ({ params: { id } }) => {
    const user = await findById(id);
    if (!user) throw new Error("User not found");
    return user;
  },
  { params: paramsSchema },
);

userController.post("/", async ({ body }) => createOne(body), {
  body: createUserSchema,
});

userController.put(
  "/:id",
  async ({ params: { id }, body }) => updateOne(id, body),
  {
    params: paramsSchema,
    body: updateUserSchema,
  },
);

userController.delete("/:id", async ({ params: { id } }) => deleteOne(id), {
  params: paramsSchema,
});
