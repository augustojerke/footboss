-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Campeonato" (
    "camp_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "camp_idsofascore" INTEGER NOT NULL,
    "camp_nome" TEXT NOT NULL,
    "camp_divisaoinferior" INTEGER,
    "camp_divisaosuperior" INTEGER
);
INSERT INTO "new_Campeonato" ("camp_divisaoinferior", "camp_divisaosuperior", "camp_id", "camp_idsofascore", "camp_nome") SELECT "camp_divisaoinferior", "camp_divisaosuperior", "camp_id", "camp_idsofascore", "camp_nome" FROM "Campeonato";
DROP TABLE "Campeonato";
ALTER TABLE "new_Campeonato" RENAME TO "Campeonato";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
