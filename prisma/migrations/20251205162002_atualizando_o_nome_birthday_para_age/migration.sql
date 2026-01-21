/*
  Warnings:

  - You are about to drop the column `birthday` on the `client` table. All the data in the column will be lost.
  - Added the required column `age` to the `Client` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `client` DROP COLUMN `birthday`,
    ADD COLUMN `age` INTEGER NOT NULL;
