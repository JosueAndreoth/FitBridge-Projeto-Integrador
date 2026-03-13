-- Senha: personal123 (BCrypt)
INSERT INTO usuarios (nome, email, senha_hash, telefone, perfil) VALUES
('Carlos Personal', 'personal@fitbridge.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh9S', '11999990001', 'PERSONAL');

INSERT INTO personal_trainers (usuario_id, cref, especialidade, bio) VALUES
(1, 'CREF-123456-G/SP', 'Musculação e Emagrecimento', 'Personal trainer com 10 anos de experiência em musculação e emagrecimento.');

-- Senha: aluno123 (BCrypt)
INSERT INTO usuarios (nome, email, senha_hash, telefone, perfil) VALUES
('João Aluno', 'aluno1@fitbridge.com', '$2a$10$8K1p/a0dR1xqM8K3p5x7.eYwQfF6z1J3F7O8X5V2L4N6M0P9R3S1u', '11999990002', 'ALUNO'),
('Maria Aluno', 'aluno2@fitbridge.com', '$2a$10$8K1p/a0dR1xqM8K3p5x7.eYwQfF6z1J3F7O8X5V2L4N6M0P9R3S1u', '11999990003', 'ALUNO');

INSERT INTO alunos (usuario_id, personal_id, data_nascimento, sexo, peso_inicial, altura, objetivo) VALUES
(2, 1, '1995-06-15', 'MASCULINO', 85.0, 1.78, 'Hipertrofia e definição muscular'),
(3, 1, '1998-03-22', 'FEMININO', 65.0, 1.65, 'Emagrecimento e condicionamento físico');

INSERT INTO exercicios (nome, grupo_muscular, descricao, video_url) VALUES
('Supino Reto', 'Peito', 'Exercício para peitoral maior com barra', null),
('Agachamento Livre', 'Quadríceps', 'Agachamento com barra nas costas', null),
('Puxada Frontal', 'Costas', 'Puxada na polia alta com barra reta', null),
('Rosca Direta', 'Bíceps', 'Rosca com barra para bíceps', null),
('Tríceps Testa', 'Tríceps', 'Extensão de tríceps com barra na testa', null),
('Leg Press', 'Quadríceps', 'Extensão de pernas no leg press 45°', null),
('Remada Curvada', 'Costas', 'Remada com barra inclinado', null),
('Desenvolvimento', 'Ombros', 'Desenvolvimento com barra para deltoides', null);

INSERT INTO servicos (personal_id, nome, descricao, preco, duracao_min, ativo) VALUES
(1, 'Treino Funcional', 'Sessão de treino funcional personalizado', 120.00, 60, true),
(1, 'Musculação', 'Treino de musculação com acompanhamento', 100.00, 60, true),
(1, 'Avaliação Física', 'Avaliação física completa com medidas e testes', 80.00, 90, true);

INSERT INTO planos_treino (aluno_id, personal_id, nome, descricao, data_inicio, data_fim, ativo) VALUES
(1, 1, 'Plano Hipertrofia João', 'Plano focado em ganho de massa muscular', CURRENT_DATE, CURRENT_DATE + INTERVAL '3 months', true),
(2, 1, 'Plano Emagrecimento Maria', 'Plano para emagrecimento e condicionamento', CURRENT_DATE, CURRENT_DATE + INTERVAL '3 months', true);

INSERT INTO treino_exercicios (plano_id, exercicio_id, series, repeticoes, carga_kg, descanso_seg, dia_semana) VALUES
(1, 1, 4, 10, 60.0, 90, 'SEGUNDA'),
(1, 3, 4, 12, 50.0, 90, 'SEGUNDA'),
(1, 2, 4, 8, 80.0, 120, 'QUARTA'),
(1, 6, 4, 12, 100.0, 90, 'QUARTA'),
(2, 2, 3, 15, 40.0, 60, 'TERCA'),
(2, 6, 3, 15, 60.0, 60, 'TERCA'),
(2, 1, 3, 12, 30.0, 60, 'QUINTA');

INSERT INTO evolucoes_fisicas (aluno_id, data_registro, peso_kg, peito_cm, cintura_cm, quadril_cm, braco_cm, coxa_cm, observacao) VALUES
(1, CURRENT_DATE - INTERVAL '60 days', 85.0, 100.0, 88.0, 95.0, 36.0, 55.0, 'Medidas iniciais'),
(1, CURRENT_DATE - INTERVAL '30 days', 83.5, 101.0, 86.0, 94.0, 37.0, 56.0, 'Boa evolução no primeiro mês'),
(2, CURRENT_DATE - INTERVAL '60 days', 65.0, 88.0, 72.0, 96.0, 29.0, 58.0, 'Medidas iniciais'),
(2, CURRENT_DATE - INTERVAL '30 days', 63.0, 87.0, 70.0, 94.0, 28.5, 57.0, 'Boa perda de medidas');
