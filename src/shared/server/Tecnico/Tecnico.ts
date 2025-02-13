import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export async function listarTecnicos() {
    return await prisma.tecnico.findMany();
}

export async function listarTecnicoPorId(id: number) {
    return await prisma.tecnico.findUnique({ where: { tec_id: id } });
}