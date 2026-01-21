-- CreateTable
CREATE TABLE `ClientOnBurger` (
    `idBuy` INTEGER NOT NULL AUTO_INCREMENT,
    `Data da compra` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `buyerId` INTEGER NOT NULL,
    `burgerId` INTEGER NOT NULL,

    PRIMARY KEY (`idBuy`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ClientOnBurger` ADD CONSTRAINT `ClientOnBurger_buyerId_fkey` FOREIGN KEY (`buyerId`) REFERENCES `Client`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ClientOnBurger` ADD CONSTRAINT `ClientOnBurger_burgerId_fkey` FOREIGN KEY (`burgerId`) REFERENCES `Burger`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
