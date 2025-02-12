-- CreateTable
CREATE TABLE "Partida" (
    "part_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "camp_id" INTEGER NOT NULL,
    "part_timemandante" INTEGER NOT NULL,
    "part_timevisitante" INTEGER NOT NULL,
    "part_data" DATETIME NOT NULL,
    "part_rodada" INTEGER NOT NULL,
    "part_placarmandante" INTEGER,
    "part_placarvisitante" INTEGER,
    CONSTRAINT "Partida_camp_id_fkey" FOREIGN KEY ("camp_id") REFERENCES "Campeonato" ("camp_id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Partida_part_timemandante_fkey" FOREIGN KEY ("part_timemandante") REFERENCES "Time" ("time_id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Partida_part_timevisitante_fkey" FOREIGN KEY ("part_timevisitante") REFERENCES "Time" ("time_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
