import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function criarCampeonatos() {
     const countCampeonatos = await prisma.campeonato.count();
     if (countCampeonatos == 0) {
          await prisma.campeonato.createMany({
               data: [
                    {
                         camp_id: 1,
                         camp_nome: "Brasileirão Série A",
                         camp_nivel: 1,
                         camp_idsofascore: 325,
                         camp_idtemporadasofascore: 58766,
                         camp_divisaosuperior: null,
                         camp_divisaoinferior: 2
                    },
                    {
                         camp_id: 2,
                         camp_nome: "Brasileirão Série B",
                         camp_nivel: 2,
                         camp_idsofascore: 390,
                         camp_idtemporadasofascore: 59015,
                         camp_divisaosuperior: 1,
                         camp_divisaoinferior: 3
                    },
                    {
                         camp_id: 3,
                         camp_nome: "Brasileirão Série C",
                         camp_nivel: 3,
                         camp_idsofascore: 1281,
                         camp_idtemporadasofascore: 59016,
                         camp_divisaosuperior: 2,
                         camp_divisaoinferior: null
                    },
               ]
          });
     }
}

export async function listarCampeonatosPorId(id_camp: number) {
     return await prisma.campeonato.findUnique({ where: { camp_id: id_camp } })
}
