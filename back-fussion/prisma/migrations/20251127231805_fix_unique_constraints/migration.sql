/*
  Warnings:

  - You are about to alter the column `email` on the `usuario` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(100)`.
  - You are about to alter the column `telefono` on the `usuario` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(20)`.
  - You are about to alter the column `dni` on the `usuario` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(20)`.
  - You are about to drop the `ejerciciousuario` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `premioreclamado` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `usuariomembresia` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `asistencia` DROP FOREIGN KEY `Asistencia_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `ejercicio` DROP FOREIGN KEY `Ejercicio_categoriaId_fkey`;

-- DropForeignKey
ALTER TABLE `ejerciciousuario` DROP FOREIGN KEY `EjercicioUsuario_ejercicioId_fkey`;

-- DropForeignKey
ALTER TABLE `ejerciciousuario` DROP FOREIGN KEY `EjercicioUsuario_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `premioreclamado` DROP FOREIGN KEY `PremioReclamado_premioId_fkey`;

-- DropForeignKey
ALTER TABLE `premioreclamado` DROP FOREIGN KEY `PremioReclamado_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `usuariomembresia` DROP FOREIGN KEY `UsuarioMembresia_membresiaId_fkey`;

-- DropForeignKey
ALTER TABLE `usuariomembresia` DROP FOREIGN KEY `UsuarioMembresia_usuarioId_fkey`;

-- DropIndex
DROP INDEX `Usuario_dni_key` ON `usuario`;

-- AlterTable
ALTER TABLE `usuario` ADD COLUMN `edad` INTEGER NULL,
    MODIFY `nombre_completo` VARCHAR(200) NULL,
    MODIFY `email` VARCHAR(100) NOT NULL,
    MODIFY `password` VARCHAR(255) NOT NULL,
    MODIFY `foto_perfil_url` VARCHAR(255) NULL,
    MODIFY `condiciones_medicas` TEXT NULL,
    MODIFY `telefono` VARCHAR(20) NULL,
    MODIFY `dni` VARCHAR(20) NULL;

-- DropTable
DROP TABLE `ejerciciousuario`;

-- DropTable
DROP TABLE `premioreclamado`;

-- DropTable
DROP TABLE `usuariomembresia`;

-- CreateTable
CREATE TABLE `usuario_membresia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `usuarioId` INTEGER NOT NULL,
    `membresiaId` INTEGER NOT NULL,
    `fecha_inicio` DATETIME(3) NOT NULL,
    `fecha_fin` DATETIME(3) NOT NULL,
    `estado` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ejercicio_usuario` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `usuarioId` INTEGER NOT NULL,
    `ejercicioId` INTEGER NOT NULL,
    `fecha_completado` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `premio_reclamado` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `usuarioId` INTEGER NOT NULL,
    `premioId` INTEGER NOT NULL,
    `fecha_reclamo` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `usuario_membresia` ADD CONSTRAINT `usuario_membresia_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuario_membresia` ADD CONSTRAINT `usuario_membresia_membresiaId_fkey` FOREIGN KEY (`membresiaId`) REFERENCES `membresia`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ejercicio` ADD CONSTRAINT `ejercicio_categoriaId_fkey` FOREIGN KEY (`categoriaId`) REFERENCES `categoria`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ejercicio_usuario` ADD CONSTRAINT `ejercicio_usuario_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ejercicio_usuario` ADD CONSTRAINT `ejercicio_usuario_ejercicioId_fkey` FOREIGN KEY (`ejercicioId`) REFERENCES `ejercicio`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `premio_reclamado` ADD CONSTRAINT `premio_reclamado_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `premio_reclamado` ADD CONSTRAINT `premio_reclamado_premioId_fkey` FOREIGN KEY (`premioId`) REFERENCES `premio`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `asistencia` ADD CONSTRAINT `asistencia_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- RedefineIndex
CREATE UNIQUE INDEX `categoria_nombre_key` ON `categoria`(`nombre`);
DROP INDEX `Categoria_nombre_key` ON `categoria`;

-- RedefineIndex
CREATE UNIQUE INDEX `ejercicio_qr_code_key` ON `ejercicio`(`qr_code`);
DROP INDEX `Ejercicio_qr_code_key` ON `ejercicio`;

-- RedefineIndex
CREATE UNIQUE INDEX `usuario_email_key` ON `usuario`(`email`);
DROP INDEX `Usuario_email_key` ON `usuario`;
