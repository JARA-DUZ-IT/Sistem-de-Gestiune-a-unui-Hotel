-- Schema HotelFlow, Etapa 10
-- Ruleaza automat la prima pornire a containerului de MariaDB

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS hotelflow
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hotelflow;

DROP TABLE IF EXISTS rezervari;
DROP TABLE IF EXISTS pachete;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pachete (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE rezervari (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  pachet_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  efectuat BOOLEAN NOT NULL DEFAULT FALSE,
  tip ENUM('single', 'double', 'suite') NOT NULL DEFAULT 'single',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_rezervari_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_rezervari_pachet
    FOREIGN KEY (pachet_id) REFERENCES pachete (id) ON DELETE SET NULL,
  INDEX idx_rezervari_user (user_id)
);

-- Date initiale
INSERT INTO pachete (nume) VALUES ('Mic dejun'), ('Demipensiune'), ('All Inclusive');

-- Etapa 10: utilizator demo; autentificarea vine in Etapa 11
INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@hotelflow.local', 'not-set-until-s11');

INSERT INTO rezervari (user_id, pachet_id, titlu, efectuat, tip) VALUES
  (1, 1, 'Emma Davis - Cam. 210', TRUE, 'double'),
  (1, 2, 'Rares - Cam. 225', TRUE, 'single'),
  (1, 3, 'Rares - Cam. 250', FALSE, 'suite'),
  (1, NULL, 'Rezervare fara pachet - Cam. 104', FALSE, 'single');