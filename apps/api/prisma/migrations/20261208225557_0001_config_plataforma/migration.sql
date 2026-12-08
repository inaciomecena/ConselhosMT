-- CreateTable
CREATE TABLE `config_plataforma` (
    `id` CHAR(36) NOT NULL,
    `chave` VARCHAR(64) NOT NULL,
    `valor` TEXT NOT NULL,
    `descricao` VARCHAR(255) NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    UNIQUE INDEX `config_plataforma_chave_key`(`chave`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
