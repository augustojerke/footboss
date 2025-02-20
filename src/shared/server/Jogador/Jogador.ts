import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export async function listarJogadoresPorTimeId(id_time: number) {
    return await prisma.jogador.findMany({
        where: { time_id: id_time },
        include: {
            estatistica: true
        },
    });
}

export async function listarJogadorPorId(id_jogador: number) {
    return await prisma.jogador.findUnique({
        where: { jog_id: id_jogador },
        include: {
            estatistica: true
        },
    });
}