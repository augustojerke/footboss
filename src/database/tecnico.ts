import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function listarTecnicos() {
     return await prisma.tecnico.findMany();
}
