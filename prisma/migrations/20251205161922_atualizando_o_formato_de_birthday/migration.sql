/*
  Warnings:

  - You are about to drop the column `Data da compra` on the `clientonburger` table. All the data in the column will be lost.
  - Changed the type of `birthday` on the `client` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE `client` DROP COLUMN `birthday`,
    ADD COLUMN `birthday` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `clientonburger` DROP COLUMN `Data da compra`,
    ADD COLUMN `dateBuy` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);
