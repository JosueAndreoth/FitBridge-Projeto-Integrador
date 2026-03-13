CREATE TABLE usuarios (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    telefone VARCHAR(50),
    perfil VARCHAR(20) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE personal_trainers (
    id BIGSERIAL PRIMARY KEY,
    usuario_id BIGINT NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    cref VARCHAR(50),
    especialidade VARCHAR(255),
    bio TEXT
);

CREATE TABLE alunos (
    id BIGSERIAL PRIMARY KEY,
    usuario_id BIGINT NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    personal_id BIGINT REFERENCES personal_trainers(id) ON DELETE SET NULL,
    data_nascimento DATE,
    sexo VARCHAR(20),
    peso_inicial DOUBLE PRECISION,
    altura DOUBLE PRECISION,
    objetivo TEXT
);

CREATE TABLE servicos (
    id BIGSERIAL PRIMARY KEY,
    personal_id BIGINT NOT NULL REFERENCES personal_trainers(id) ON DELETE CASCADE,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    preco NUMERIC(10,2),
    duracao_min INTEGER,
    ativo BOOLEAN DEFAULT TRUE
);

CREATE TABLE agendamentos (
    id BIGSERIAL PRIMARY KEY,
    aluno_id BIGINT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    servico_id BIGINT NOT NULL REFERENCES servicos(id) ON DELETE CASCADE,
    data_hora TIMESTAMP NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDENTE',
    observacao TEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE planos_treino (
    id BIGSERIAL PRIMARY KEY,
    aluno_id BIGINT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    personal_id BIGINT NOT NULL REFERENCES personal_trainers(id) ON DELETE CASCADE,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    data_inicio DATE,
    data_fim DATE,
    ativo BOOLEAN DEFAULT TRUE
);

CREATE TABLE exercicios (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    grupo_muscular VARCHAR(100),
    descricao TEXT,
    video_url VARCHAR(500)
);

CREATE TABLE treino_exercicios (
    id BIGSERIAL PRIMARY KEY,
    plano_id BIGINT NOT NULL REFERENCES planos_treino(id) ON DELETE CASCADE,
    exercicio_id BIGINT NOT NULL REFERENCES exercicios(id) ON DELETE CASCADE,
    series INTEGER,
    repeticoes INTEGER,
    carga_kg DOUBLE PRECISION,
    descanso_seg INTEGER,
    dia_semana VARCHAR(20)
);

CREATE TABLE evolucoes_fisicas (
    id BIGSERIAL PRIMARY KEY,
    aluno_id BIGINT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    data_registro DATE NOT NULL,
    peso_kg DOUBLE PRECISION,
    peito_cm DOUBLE PRECISION,
    cintura_cm DOUBLE PRECISION,
    quadril_cm DOUBLE PRECISION,
    braco_cm DOUBLE PRECISION,
    coxa_cm DOUBLE PRECISION,
    observacao TEXT
);
