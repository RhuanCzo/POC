/*
  Warnings:

  - You are about to drop the column `gen` on the `movies` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `movies` table. All the data in the column will be lost.
  - You are about to drop the column `platform` on the `movies` table. All the data in the column will be lost.
  - You are about to drop the column `whatched` on the `movies` table. All the data in the column will be lost.
  - You are about to drop the `descriptions` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `genre` to the `movies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `release_year` to the `movies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sinopsis` to the `movies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `movies` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "descriptions" DROP CONSTRAINT "descriptions_movie_id_fkey";

-- DropForeignKey
ALTER TABLE "descriptions" DROP CONSTRAINT "descriptions_user_id_fkey";

-- AlterTable
ALTER TABLE "movies" DROP COLUMN "gen",
DROP COLUMN "name",
DROP COLUMN "platform",
DROP COLUMN "whatched",
ADD COLUMN     "genre" INTEGER NOT NULL,
ADD COLUMN     "release_year" INTEGER NOT NULL,
ADD COLUMN     "sinopsis" TEXT NOT NULL,
ADD COLUMN     "title" VARCHAR(100) NOT NULL;

-- AlterTable
ALTER TABLE "user_movie" ALTER COLUMN "user_id" DROP NOT NULL,
ALTER COLUMN "movie_id" DROP NOT NULL;

-- DropTable
DROP TABLE "descriptions";

-- CreateTable
CREATE TABLE "genres" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(50),

    CONSTRAINT "genres_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "movies" ADD CONSTRAINT "movies_genre_fkey" FOREIGN KEY ("genre") REFERENCES "genres"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
