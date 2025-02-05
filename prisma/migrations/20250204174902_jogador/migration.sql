-- CreateTable
CREATE TABLE "Jogador" (
    "jog_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "jog_nome" TEXT NOT NULL,
    "time_id" INTEGER NOT NULL,
    "jog_nomecamisa" TEXT NOT NULL,
    "jog_numerocamisa" INTEGER NOT NULL,
    "jog_idsofascore" INTEGER NOT NULL,
    "jog_posicao" TEXT NOT NULL,
    "jog_altura" INTEGER NOT NULL,
    "jog_pedominante" INTEGER NOT NULL,
    "jog_nacionalidade" TEXT NOT NULL,
    "jog_datanascimento" DATETIME NOT NULL,
    "jog_valormercado" DECIMAL NOT NULL,
    "jog_datacontrato" DATETIME,
    CONSTRAINT "Jogador_time_id_fkey" FOREIGN KEY ("time_id") REFERENCES "Time" ("time_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Estatistica" (
    "est_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "jog_id" INTEGER NOT NULL,
    "est_overall" INTEGER NOT NULL,
    "est_ataque" INTEGER NOT NULL,
    "est_defesa" INTEGER NOT NULL,
    "est_criatividade" INTEGER NOT NULL,
    "est_ano" INTEGER NOT NULL,
    CONSTRAINT "Estatistica_jog_id_fkey" FOREIGN KEY ("jog_id") REFERENCES "Jogador" ("jog_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
