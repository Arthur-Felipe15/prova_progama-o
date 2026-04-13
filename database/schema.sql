CREATE TABLE IF NOT EXISTS filmes (
  filmes INTEGER NOT NULL AUTO_INCREMENT,
  estilo TINYINT NULL,
  nome VARCHAR(30) NOT NULL,
  ano CHAR(4) NOT NULL,
  duracao CHAR(3) NOT NULL,
  foto VARCHAR(45) NOT NULL,
  sinopse LONGTEXT NULL,
  video VARCHAR(45) NULL,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  PRIMARY KEY (filmes)
);

CREATE TABLE IF NOT EXISTS clientes (
  clientes NUMERIC(18, 0) NOT NULL,
  nome VARCHAR(30) NOT NULL,
  endereco VARCHAR(40) NULL,
  fone VARCHAR(15) NOT NULL,
  PRIMARY KEY (clientes)
);

CREATE TABLE IF NOT EXISTS locacoes (
  locacao DOUBLE NOT NULL,
  filme INTEGER NULL,
  cliente NUMERIC(18, 0) NULL,
  emissao TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  documentacao TIMESTAMP NULL,
  valor DECIMAL(10, 2) NULL,
  PRIMARY KEY (locacao),
  CONSTRAINT fk_locacoes_filmes
    FOREIGN KEY (filme) REFERENCES filmes (filmes),
  CONSTRAINT fk_locacoes_clientes
    FOREIGN KEY (cliente) REFERENCES clientes (clientes)
);
