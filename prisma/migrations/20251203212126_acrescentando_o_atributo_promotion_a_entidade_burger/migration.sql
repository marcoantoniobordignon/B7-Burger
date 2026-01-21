/*
  Warnings:

  - Added the required column `promotion` to the `Burger` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `burger` ADD COLUMN `promotion` BOOLEAN NOT NULL;
