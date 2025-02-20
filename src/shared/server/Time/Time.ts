import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export async function listaTimePorId(id_time: number) {
    return await prisma.time.findUnique({ where: { time_id: id_time } });
}

export async function listarTimesPorDivisao(id_divisao: number) {
    return await prisma.time.findMany({ where: { time_divisao: id_divisao } });
}