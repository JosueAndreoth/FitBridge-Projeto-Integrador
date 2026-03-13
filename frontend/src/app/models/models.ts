export interface Usuario {
  id: number;
  nome: string;
  email: string;
  telefone?: string;
  perfil: 'PERSONAL' | 'ALUNO';
  criadoEm?: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  perfil: string;
  nome: string;
  email: string;
}

export interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
  perfil: 'PERSONAL' | 'ALUNO';
  cref?: string;
  especialidade?: string;
  bio?: string;
}

export interface AlunoRequest {
  nome?: string;
  email?: string;
  senha?: string;
  telefone?: string;
  dataNascimento?: string;
  sexo?: string;
  pesoInicial?: number;
  altura?: number;
  objetivo?: string;
}

export interface AlunoResponse {
  id: number;
  usuarioId: number;
  nome: string;
  email: string;
  telefone?: string;
  dataNascimento?: string;
  sexo?: string;
  pesoInicial?: number;
  altura?: number;
  objetivo?: string;
  perfil: string;
}

export interface ServicoRequest {
  nome: string;
  descricao?: string;
  preco: number;
  duracaoMin?: number;
  ativo?: boolean;
}

export interface ServicoResponse {
  id: number;
  nome: string;
  descricao?: string;
  preco: number;
  duracaoMin?: number;
  ativo: boolean;
  personalId: number;
  personalNome: string;
}

export interface AgendamentoRequest {
  servicoId: number;
  dataHora: string;
  observacao?: string;
}

export interface AgendamentoResponse {
  id: number;
  alunoId: number;
  alunoNome: string;
  servicoId: number;
  servicoNome: string;
  dataHora: string;
  status: 'PENDENTE' | 'CONFIRMADO' | 'CANCELADO' | 'CONCLUIDO';
  observacao?: string;
  criadoEm: string;
}

export interface TreinoExercicioResponse {
  id: number;
  exercicioId: number;
  exercicioNome: string;
  grupoMuscular?: string;
  series?: number;
  repeticoes?: number;
  cargaKg?: number;
  descansoSeg?: number;
  diaSemana?: string;
}

export interface TreinoExercicioRequest {
  exercicioId: number;
  series?: number;
  repeticoes?: number;
  cargaKg?: number;
  descansoSeg?: number;
  diaSemana?: string;
}

export interface PlanoTreinoRequest {
  alunoId: number;
  nome: string;
  descricao?: string;
  dataInicio?: string;
  dataFim?: string;
  ativo?: boolean;
}

export interface PlanoTreinoResponse {
  id: number;
  alunoId: number;
  alunoNome: string;
  personalId: number;
  personalNome: string;
  nome: string;
  descricao?: string;
  dataInicio?: string;
  dataFim?: string;
  ativo: boolean;
  exercicios: TreinoExercicioResponse[];
}

export interface EvolucaoFisicaRequest {
  dataRegistro: string;
  pesoKg?: number;
  peitoCm?: number;
  cinturaCm?: number;
  quadrilCm?: number;
  bracoCm?: number;
  coxaCm?: number;
  observacao?: string;
}

export interface EvolucaoFisicaResponse {
  id: number;
  alunoId: number;
  alunoNome: string;
  dataRegistro: string;
  pesoKg?: number;
  peitoCm?: number;
  cinturaCm?: number;
  quadrilCm?: number;
  bracoCm?: number;
  coxaCm?: number;
  observacao?: string;
}

export interface Exercicio {
  id: number;
  nome: string;
  grupoMuscular?: string;
  descricao?: string;
  videoUrl?: string;
}
