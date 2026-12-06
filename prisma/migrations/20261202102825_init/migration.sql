/*
  Warnings:

  - You are about to drop the column `is_student_only` on the `Permissions` table. All the data in the column will be lost.
  - You are about to drop the column `is_teacher_only` on the `Permissions` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Permissions" DROP COLUMN "is_student_only",
DROP COLUMN "is_teacher_only";
