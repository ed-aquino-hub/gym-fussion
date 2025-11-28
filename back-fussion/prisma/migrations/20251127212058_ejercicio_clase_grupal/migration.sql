-- AlterTable
ALTER TABLE `ejercicio` ADD COLUMN `capacidad_maxima` INTEGER NULL,
    ADD COLUMN `cupos_actuales` INTEGER NULL,
    ADD COLUMN `horario` VARCHAR(191) NULL,
    ADD COLUMN `instructor` VARCHAR(191) NULL,
    ADD COLUMN `url_imagen` VARCHAR(191) NULL;
