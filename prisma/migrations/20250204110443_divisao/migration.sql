/*
  Warnings:

  - You are about to drop the column `camp_divisao` on the `Campeonato` table. All the data in the column will be lost.
  - Added the required column `camp_divisaoinferior` to the `Campeonato` table without a default value. This is not possible if the table is not empty.
  - Added the required column `camp_divisaosuperior` to the `Campeonato` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Campeonato" (
    "camp_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "camp_idsofascore" INTEGER NOT NULL,
    "camp_nome" TEXT NOT NULL,
    "camp_divisaoinferior" INTEGER NOT NULL,
    "camp_divisaosuperior" INTEGER NOT NULL
);
INSERT INTO "new_Campeonato" ("camp_id", "camp_idsofascore", "camp_nome") SELECT "camp_id", "camp_idsofascore", "camp_nome" FROM "Campeonato";
DROP TABLE "Campeonato";
ALTER TABLE "new_Campeonato" RENAME TO "Campeonato";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
