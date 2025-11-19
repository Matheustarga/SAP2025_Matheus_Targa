-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `mydb` DEFAULT CHARACTER SET utf8 ;
USE `mydb` ;

-- -----------------------------------------------------
-- Table `mydb`.`USERS`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`USERS` ;

CREATE TABLE IF NOT EXISTS `mydb`.`USERS` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(45) NULL,
  `senha` VARCHAR(45) NULL,
  `nome completo` VARCHAR(45) NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `mydb`.`PRODUCTS`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`PRODUCTS` ;

CREATE TABLE IF NOT EXISTS `mydb`.`PRODUCTS` (
  `idPRODUCTS` INT NOT NULL,
  `nome` VARCHAR(45) NULL,
  `categoria` VARCHAR(45) NULL,
  `mat_cabeca` VARCHAR(45) NULL,
  `mat_cabo` VARCHAR(45) NULL,
  `tamanho` VARCHAR(45) NULL,
  `peso` VARCHAR(45) NULL,
  `quantidade` INT NULL,
  `est_min` INT NULL,
  PRIMARY KEY (`idPRODUCTS`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `mydb`.`MOVEMENTS`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`MOVEMENTS` ;

CREATE TABLE IF NOT EXISTS `mydb`.`MOVEMENTS` (
  `idMOVEMENTS` INT NOT NULL,
  `quantidade` INT NULL,
  `tipo` VARCHAR(45) NULL,
  `data` DATE NULL,
  `qtd_antes` INT NULL,
  `qtd_depois` INT NULL,
  `MOVEMENTScol` VARCHAR(45) NULL,
  `USERS_id` INT NOT NULL,
  `PRODUCTS_idPRODUCTS` INT NOT NULL,
  PRIMARY KEY (`idMOVEMENTS`, `USERS_id`, `PRODUCTS_idPRODUCTS`),
  INDEX `fk_MOVEMENTS_USERS_idx` (`USERS_id` ASC) VISIBLE,
  INDEX `fk_MOVEMENTS_PRODUCTS1_idx` (`PRODUCTS_idPRODUCTS` ASC) VISIBLE,
  CONSTRAINT `fk_MOVEMENTS_USERS`
    FOREIGN KEY (`USERS_id`)
    REFERENCES `mydb`.`USERS` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_MOVEMENTS_PRODUCTS1`
    FOREIGN KEY (`PRODUCTS_idPRODUCTS`)
    REFERENCES `mydb`.`PRODUCTS` (`idPRODUCTS`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
