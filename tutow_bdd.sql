-- phpMyAdmin SQL Dump
-- version 4.9.2
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1:3309
-- Généré le :  ven. 17 mars 2023 à 07:54
-- Version du serveur :  8.0.18
-- Version de PHP :  7.3.12
-- SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
-- SET AUTOCOMMIT = 0;
-- START TRANSACTION;
-- SET time_zone = "+00:00";
/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */
;

/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */
;

/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */
;

/*!40101 SET NAMES utf8mb4 */
;

--
-- Base de données :  tutow_bdd
--
-- --------------------------------------------------------
--
-- Structure de la table userinfo
--
DROP TABLE IF EXISTS userinfo;

DROP TABLE IF EXISTS video;

CREATE TABLE userinfo (
  id_user VARCHAR(50) PRIMARY KEY NOT NULL,
  name VARCHAR(100) NOT NULL,
  surname VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  date_subscription DATE NOT NULL,
  description VARCHAR(500),
  nb_subscription INT(12),
  nb_subscriber INT(12),
  nb_total_like INT(12),
  nb_video INT(12)
);

--
-- Déchargement des données de la table userinfo
--
INSERT INTO
  userinfo
VALUES
  (
    'arierfhd',
    'Morel',
    'Alexandre',
    'alexandre.morel69@gmail.com',
    '2023-03-18',
    'la vie est belle <3',
    50,
    15,
    20,
    4
  );

INSERT INTO
  userinfo
VALUES
  (
    'rorobadass',
    'Didier',
    'Romane',
    'romane.morel69@gmail.com',
    '2023-03-25',
    'la vie est belle <3',
    50,
    15,
    20,
    2
  );

INSERT INTO
  userinfo
VALUES
  (
    'lalouloutedu13',
    'Macé',
    'Louna',
    'alexandre.morel69@gmail.com',
    '2023-04-01',
    'la vie est belle <3',
    50,
    15,
    20,
    2
  );

INSERT INTO
  userinfo
VALUES
  (
    'jjcorbu',
    'Corbu',
    'Julien',
    'alexandre.morel69@gmail.com',
    '2023-04-10',
    'la vie est belle <3',
    50,
    15,
    20,
    2
  );

INSERT INTO
  userinfo
VALUES
  (
    'maxlamenace',
    'Montenegro',
    'Maxime',
    'alexandre.morel69@gmail.com',
    '2023-05-21',
    'la vie est belle <3',
    50,
    15,
    20,
    2
  );

INSERT INTO
  userinfo
VALUES
  (
    'pierrolerigolo',
    'Boucharlat',
    'Pierre',
    'alexandre.morel69@gmail.com',
    '2023-06-13',
    'la vie est belle <3',
    50,
    15,
    20,
    2
  );

-- --------------------------------------------------------
--
-- Structure de la table video
--
CREATE TABLE video (
  id_video INT(12) PRIMARY KEY NOT NULL AUTO_INCREMENT,
  id_user VARCHAR(50) NOT NULL,
  date_publication DATE NOT NULL,
  description VARCHAR(300) NOT NULL,
  url_video VARCHAR(300) NOT NULL,
  nb_like INT(12),
  nb_comment INT(12),
  nb_share INT(12)
);

--
-- Déchargement des données de la table video
--
INSERT INTO
  video
VALUES
  (
    1,
    'arierfhd',
    '2023-03-25',
    'I love pasta <3\r\nson original - Old Things Never Die',
    'https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2',
    8123,
    1632,
    321
  );

INSERT INTO
  video
VALUES
  (
    2,
    'arierfhd',
    '2023-03-28',
    'Super l’ambiance ici',
    'https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2',
    2500,
    1584,
    156
  );

INSERT INTO
  video
VALUES
  (
    3,
    'arierfhd',
    '2023-04-03',
    'Le jour ou j’ai failli faire un truc bien dans ma vie',
    'https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2',
    12447,
    2678,
    700
  );

INSERT INTO
  video
VALUES
  (
    4,
    'arierfhd',
    '2023-04-15',
    'Eclaté cette appli wtf',
    'https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2',
    124078,
    12354,
    7536
  );

INSERT INTO
  video
VALUES
  (
    5,
    'ccocasse',
    '2023-03-18',
    'URBAIN #urbain #tiktok #humour\r\nson original - Ccocasse 😁',
    'https://www.tiktok.com/e8ed1678-b88e-4fb7-860e-6562d8bc257c',
    12300,
    635,
    112
  );

INSERT INTO
  video
VALUES
  (
    6,
    'kevinbparry',
    '2023-03-18',
    'My best ✨visual effects✨ from the past two years!\r\noriginal sound - Kevin Parry',
    'https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2',
    9900000,
    132500,
    46700
  );

INSERT INTO
  video
VALUES
  (
    7,
    'frenchycaps',
    '2023-03-18',
    '#collage @delia.newman👾 En esperant que les tutos de #frenchycaps t’aide 🍻 #beer\r\nCornfield Chase - Hans Zimmer',
    'https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2',
    29000,
    24,
    85
  );