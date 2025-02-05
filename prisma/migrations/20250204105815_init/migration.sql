-- CreateTable
CREATE TABLE "Campeonato" (
    "camp_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "camp_idsofascore" INTEGER NOT NULL,
    "camp_nome" TEXT NOT NULL,
    "camp_divisao" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "Time" (
    "time_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "time_idsofascore" INTEGER NOT NULL,
    "time_nome" TEXT NOT NULL,
    "time_divisao" INTEGER NOT NULL
);
