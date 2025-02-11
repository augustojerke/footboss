import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export async function listarTecnicos() {
    await prisma.tecnico.findMany();
}

export async function listarTecnicoPorId(id: number) {
    await prisma.tecnico.findUnique({ where: { tec_id: id } });
}