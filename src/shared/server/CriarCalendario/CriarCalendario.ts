import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function criarCalendario(tx: Prisma.TransactionClient = prisma, data: Date = new Date("01-01-2025"), ano: number = 2025) {
    const campeonatos = await tx.campeonato.findMany();
    for (let camp of campeonatos) {
        const times = await tx.time.findMany({
            where: {
                time_divisao: camp.camp_id
            }
        })
        const dataInicio = data;
        const numTimes = times.length;
        const rodadas = (numTimes - 1) * 2;
        const intervaloDias = 7;
        let timesOrdenados = [...times];

        for (let rodada = 0; rodada < rodadas; rodada++) {
            for (let i = 0; i < numTimes / 2; i++) {
                const mandante = rodada < numTimes - 1 ? timesOrdenados[i] : timesOrdenados[numTimes - 1 - i];
                const visitante = rodada < numTimes - 1 ? timesOrdenados[numTimes - 1 - i] : timesOrdenados[i];
                const dataPartida = new Date(dataInicio);
                dataPartida.setDate(dataInicio.getDate() + rodada * intervaloDias);

                await tx.partida.create({
                    data: {
                        camp_id: camp.camp_id,
                        part_timemandante: mandante.time_id,
                        part_timevisitante: visitante.time_id,
                        part_data: dataPartida,
                        part_rodada: rodada + 1,
                        part_placarmandante: null,
                        part_placarvisitante: null,
                        part_ano: ano
                    },
                });
            }
            timesOrdenados.splice(1, 0, timesOrdenados.pop()!);
        }
    }
}

criarCalendario();

