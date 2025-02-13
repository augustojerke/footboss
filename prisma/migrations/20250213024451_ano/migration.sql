/*
  Warnings:

  - Added the required column `part_ano` to the `Partida` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Partida" (
    "part_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "camp_id" INTEGER NOT NULL,
    "part_timemandante" INTEGER NOT NULL,
    "part_timevisitante" INTEGER NOT NULL,
    "part_data" DATETIME NOT NULL,
    "part_rodada" INTEGER NOT NULL,
    "part_placarmandante" INTEGER,
    "part_placarvisitante" INTEGER,
    "part_ano" INTEGER NOT NULL,
    CONSTRAINT "Partida_camp_id_fkey" FOREIGN KEY ("camp_id") REFERENCES "Campeonato" ("camp_id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Partida_part_timemandante_fkey" FOREIGN KEY ("part_timemandante") REFERENCES "Time" ("time_id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Partida_part_timevisitante_fkey" FOREIGN KEY ("part_timevisitante") REFERENCES "Time" ("time_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Partida" ("camp_id", "part_data", "part_id", "part_placarmandante", "part_placarvisitante", "part_rodada", "part_timemandante", "part_timevisitante") SELECT "camp_id", "part_data", "part_id", "part_placarmandante", "part_placarvisitante", "part_rodada", "part_timemandante", "part_timevisitante" FROM "Partida";
DROP TABLE "Partida";
ALTER TABLE "new_Partida" RENAME TO "Partida";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
