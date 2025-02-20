import { Estatistica, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function alterarEstatisticaPorIdJogador(id_jogador: number, estatistica: Estatistica) {
    await prisma.estatistica.updateMany({
        where: { jog_id: id_jogador },
        data: estatistica,
    });
}
