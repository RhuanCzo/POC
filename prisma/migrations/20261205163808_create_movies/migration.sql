-- CreateTable
CREATE TABLE "movies" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(20) NOT NULL,
    "platform" VARCHAR(15) NOT NULL,
    "gen" VARCHAR(15) NOT NULL,
    "whatched" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "movies_pkey" PRIMARY KEY ("id")
);
