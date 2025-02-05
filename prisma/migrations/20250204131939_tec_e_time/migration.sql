/*
  Warnings:

  - Added the required column `tec_id` to the `Time` table without a default value. This is not possible if the table is not empty.
  - Added the required column `time_capacidadeestadio` to the `Time` table without a default value. This is not possible if the table is not empty.
  - Added the required column `time_cidade` to the `Time` table without a default value. This is not possible if the table is not empty.
  - Added the required column `time_datafundacao` to the `Time` table without a default value. This is not possible if the table is not empty.
  - Added the required column `time_estadio` to the `Time` table without a default value. This is not possible if the table is not empty.
  - Added the required column `time_tag` to the `Time` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "Tecnico" (
    "tec_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tec_nome" TEXT NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Time" (
    "time_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "time_idsofascore" INTEGER NOT NULL,
    "time_nome" TEXT NOT NULL,
    "time_divisao" INTEGER NOT NULL,
    "tec_id" INTEGER NOT NULL,
    "time_cidade" TEXT NOT NULL,
    "time_estadio" TEXT NOT NULL,
    "time_datafundacao" DATETIME NOT NULL,
    "time_capacidadeestadio" INTEGER NOT NULL,
    "time_tag" TEXT NOT NULL,
    CONSTRAINT "Time_tec_id_fkey" FOREIGN KEY ("tec_id") REFERENCES "Tecnico" ("tec_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Time" ("time_divisao", "time_id", "time_idsofascore", "time_nome") SELECT "time_divisao", "time_id", "time_idsofascore", "time_nome" FROM "Time";
DROP TABLE "Time";
ALTER TABLE "new_Time" RENAME TO "Time";
CREATE UNIQUE INDEX "Time_tec_id_key" ON "Time"("tec_id");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
