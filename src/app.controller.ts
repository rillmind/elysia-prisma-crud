import { Elysia } from "elysia";
import { hello } from "./app.service";

export const appController = new Elysia();

appController.get("/", hello);
