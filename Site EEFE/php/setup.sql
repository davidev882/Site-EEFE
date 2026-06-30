-- ============================================================
-- EEFE — Script de criação do banco de dados
-- Execute este script no seu MySQL/MariaDB
-- ============================================================

CREATE DATABASE IF NOT EXISTS eefe_portal
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE eefe_portal;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome       VARCHAR(150)  NOT NULL,
  email      VARCHAR(200)  NOT NULL UNIQUE,
  senha_hash VARCHAR(255)  NOT NULL,
  tipo       ENUM('aluno','servidor') NOT NULL,
  cargo      VARCHAR(100)  DEFAULT NULL,   -- cargo do servidor ou turma do aluno
  ativo      TINYINT(1)    NOT NULL DEFAULT 1,
  criado_em  DATETIME      NOT NULL DEFAULT NOW(),
  KEY idx_email_tipo (email, tipo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabela de publicações
CREATE TABLE IF NOT EXISTS posts (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  titulo       VARCHAR(300)   NOT NULL,
  conteudo     TEXT           NOT NULL,
  categoria    ENUM('aviso','evento','noticia','comunicado','esporte') NOT NULL DEFAULT 'noticia',
  autor_id     INT UNSIGNED   NOT NULL,
  autor_nome   VARCHAR(150)   NOT NULL,
  publicado    TINYINT(1)     NOT NULL DEFAULT 1,
  criado_em    DATETIME       NOT NULL DEFAULT NOW(),
  atualizado_em DATETIME      NULL,
  CONSTRAINT fk_post_autor FOREIGN KEY (autor_id) REFERENCES usuarios(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Usuários de demonstração
-- Senha: eefe2025 (hash bcrypt)
INSERT INTO usuarios (nome, email, senha_hash, tipo, cargo) VALUES
  ('Administrador EEFE', 'admin@eefe.edu.br',
   '$2y$12$dummyhashplaceholderfordemoadmin', 'servidor', 'Diretor(a)'),
  ('Prof. João Victor',  'joao@eefe.edu.br',
   '$2y$12$dummyhashplaceholderfordemoteach', 'servidor', 'Professor(a)'),
  ('Aluno Demonstração', 'aluno@eefe.edu.br',
   '$2y$12$dummyhashplaceholderfordemostud', 'aluno', '3° Ano A');

-- Publicações de demonstração
INSERT INTO posts (titulo, conteudo, categoria, autor_id, autor_nome) VALUES
  ('Inscrições para o ENEM 2025 abertas',
   'A Escola Estadual Frei Eustáquio informa que as inscrições para o ENEM 2025 estão abertas até o dia 28 de junho. Alunos do 3° ano devem comparecer à secretaria com RG, CPF e comprovante de residência.',
   'aviso', 1, 'Secretaria Escolar'),

  ('12ª Gincana Cultural EEFE — Inscrições abertas',
   'A 12ª edição da Gincana Cultural da EEFE está confirmada para o dia 10 de julho. Tema: "Minas Gerais: Raízes e Futuro". Inscrições até 30 de junho.',
   'evento', 1, 'Coordenação Pedagógica'),

  ('EEFE conquista 3 ouros na Olimpíada de Matemática',
   'Parabéns aos alunos que representaram nossa escola na fase regional! A E.E. Frei Eustáquio conquistou 3 medalhas de ouro, 2 de prata e 1 de bronze.',
   'noticia', 2, 'Prof. João Victor');
