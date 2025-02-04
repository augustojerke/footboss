-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Time" (
    "time_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "time_idsofascore" INTEGER NOT NULL,
    "time_nome" TEXT NOT NULL,
    "time_divisao" INTEGER NOT NULL,
    "tec_id" INTEGER NOT NULL,
    "time_cidade" TEXT,
    "time_estadio" TEXT,
    "time_datafundacao" DATETIME,
    "time_capacidadeestadio" INTEGER,
    "time_tag" TEXT,
    CONSTRAINT "Time_tec_id_fkey" FOREIGN KEY ("tec_id") REFERENCES "Tecnico" ("tec_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Time" ("tec_id", "time_capacidadeestadio", "time_cidade", "time_datafundacao", "time_divisao", "time_estadio", "time_id", "time_idsofascore", "time_nome", "time_tag") SELECT "tec_id", "time_capacidadeestadio", "time_cidade", "time_datafundacao", "time_divisao", "time_estadio", "time_id", "time_idsofascore", "time_nome", "time_tag" FROM "Time";
DROP TABLE "Time";
ALTER TABLE "new_Time" RENAME TO "Time";
CREATE UNIQUE INDEX "Time_tec_id_key" ON "Time"("tec_id");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
