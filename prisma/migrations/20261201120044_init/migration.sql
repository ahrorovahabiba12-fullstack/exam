/*
  Warnings:

  - You are about to drop the `Phone_numbers` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `phoneNumber` to the `Users` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Phone_numbers" DROP CONSTRAINT "Phone_numbers_user_id_fkey";

-- AlterTable
ALTER TABLE "Users" ADD COLUMN     "phoneNumber" TEXT NOT NULL;

-- DropTable
DROP TABLE "Phone_numbers";
