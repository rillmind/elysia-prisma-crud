import { Elysia } from "elysia";
import { appController } from "./app.controller";
import { userController } from "./user/user.controller";

const port = 3000;

export const app = new Elysia();

app.use(appController);
app.use(userController);

app.listen(port);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
