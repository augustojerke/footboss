-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Jogador" (
    "jog_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "jog_nome" TEXT NOT NULL,
    "time_id" INTEGER NOT NULL,
    "jog_nomecamisa" TEXT NOT NULL,
    "jog_numerocamisa" INTEGER NOT NULL,
    "jog_idsofascore" INTEGER NOT NULL,
    "jog_posicao" TEXT NOT NULL,
    "jog_altura" INTEGER NOT NULL,
    "jog_pedominante" TEXT NOT NULL,
    "jog_nacionalidade" TEXT NOT NULL,
    "jog_datanascimento" DATETIME NOT NULL,
    "jog_valormercado" DECIMAL NOT NULL,
    "jog_datacontrato" DATETIME,
    CONSTRAINT "Jogador_time_id_fkey" FOREIGN KEY ("time_id") REFERENCES "Time" ("time_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Jogador" ("jog_altura", "jog_datacontrato", "jog_datanascimento", "jog_id", "jog_idsofascore", "jog_nacionalidade", "jog_nome", "jog_nomecamisa", "jog_numerocamisa", "jog_pedominante", "jog_posicao", "jog_valormercado", "time_id") SELECT "jog_altura", "jog_datacontrato", "jog_datanascimento", "jog_id", "jog_idsofascore", "jog_nacionalidade", "jog_nome", "jog_nomecamisa", "jog_numerocamisa", "jog_pedominante", "jog_posicao", "jog_valormercado", "time_id" FROM "Jogador";
DROP TABLE "Jogador";
ALTER TABLE "new_Jogador" RENAME TO "Jogador";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
