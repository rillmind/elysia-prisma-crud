import { prisma } from "../prisma/prisma.service";
import type { CreateUserInput, UpdateUserInput } from "./user.schema";

export async function findAll() {
  return prisma.user.findMany();
}

export async function findById(id: number) {
  return prisma.user.findUnique({ where: { id } });
}

export async function createOne(data: CreateUserInput) {
  return prisma.user.create({ data });
}

export async function updateOne(id: number, data: UpdateUserInput) {
  return prisma.user.update({ where: { id }, data });
}

export async function deleteOne(id: number) {
  return prisma.user.delete({ where: { id } });
}
