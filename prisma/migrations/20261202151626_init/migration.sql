/*
  Warnings:

  - You are about to alter the column `value` on the `Collocations` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(256)`.
  - You are about to alter the column `normalized_value` on the `Collocations` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(256)`.
  - You are about to alter the column `title` on the `Languages` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(64)`.
  - You are about to alter the column `native_title` on the `Languages` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(64)`.
  - You are about to alter the column `short_code` on the `Languages` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(8)`.
  - You are about to alter the column `title` on the `Parts_of_speech` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(64)`.
  - You are about to alter the column `short_title` on the `Parts_of_speech` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(16)`.
  - You are about to alter the column `value` on the `Pronunciations` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(128)`.
  - You are about to alter the column `audio` on the `Pronunciations` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(256)`.
  - You are about to alter the column `value` on the `Translations` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(512)`.
  - You are about to alter the column `normalized_value` on the `Translations` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(512)`.
  - You are about to drop the column `phoneNumber` on the `Users` table. All the data in the column will be lost.
  - Added the required column `phone_number` to the `Users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Collocations" ALTER COLUMN "value" SET DATA TYPE VARCHAR(256),
ALTER COLUMN "normalized_value" SET DATA TYPE VARCHAR(256);

-- AlterTable
ALTER TABLE "Languages" ALTER COLUMN "title" SET DATA TYPE VARCHAR(64),
ALTER COLUMN "native_title" SET DATA TYPE VARCHAR(64),
ALTER COLUMN "short_code" SET DATA TYPE VARCHAR(8);

-- AlterTable
ALTER TABLE "Parts_of_speech" ALTER COLUMN "title" SET DATA TYPE VARCHAR(64),
ALTER COLUMN "short_title" SET DATA TYPE VARCHAR(16);

-- AlterTable
ALTER TABLE "Pronunciations" ALTER COLUMN "value" SET DATA TYPE VARCHAR(128),
ALTER COLUMN "audio" SET DATA TYPE VARCHAR(256);

-- AlterTable
ALTER TABLE "Translations" ALTER COLUMN "value" SET DATA TYPE VARCHAR(512),
ALTER COLUMN "normalized_value" SET DATA TYPE VARCHAR(512);

-- AlterTable
ALTER TABLE "Users" DROP COLUMN "phoneNumber",
ADD COLUMN     "phone_number" VARCHAR(32) NOT NULL;
