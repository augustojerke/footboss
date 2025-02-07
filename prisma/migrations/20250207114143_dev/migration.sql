-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Estatistica" (
    "est_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "jog_id" INTEGER NOT NULL,
    "est_overall" INTEGER NOT NULL,
    "est_ataque" INTEGER,
    "est_defesa" INTEGER NOT NULL,
    "est_criatividade" INTEGER NOT NULL,
    "est_ano" INTEGER NOT NULL,
    CONSTRAINT "Estatistica_jog_id_fkey" FOREIGN KEY ("jog_id") REFERENCES "Jogador" ("jog_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Estatistica" ("est_ano", "est_ataque", "est_criatividade", "est_defesa", "est_id", "est_overall", "jog_id") SELECT "est_ano", "est_ataque", "est_criatividade", "est_defesa", "est_id", "est_overall", "jog_id" FROM "Estatistica";
DROP TABLE "Estatistica";
ALTER TABLE "new_Estatistica" RENAME TO "Estatistica";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
