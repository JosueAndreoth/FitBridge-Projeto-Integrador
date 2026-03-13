import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  AlunoRequest, AlunoResponse, AgendamentoResponse,
  ServicoRequest, ServicoResponse, PlanoTreinoRequest,
  PlanoTreinoResponse, TreinoExercicioRequest, TreinoExercicioResponse,
  EvolucaoFisicaRequest, EvolucaoFisicaResponse
} from '../../models/models';

@Injectable({ providedIn: 'root' })
export class PersonalService {
  constructor(private http: HttpClient) {}

  listarAlunos(): Observable<AlunoResponse[]> {
    return this.http.get<AlunoResponse[]>('/api/personal/alunos');
  }

  cadastrarAluno(aluno: AlunoRequest): Observable<AlunoResponse> {
    return this.http.post<AlunoResponse>('/api/personal/alunos', aluno);
  }

  editarAluno(id: number, aluno: AlunoRequest): Observable<AlunoResponse> {
    return this.http.put<AlunoResponse>(`/api/personal/alunos/${id}`, aluno);
  }

  removerAluno(id: number): Observable<void> {
    return this.http.delete<void>(`/api/personal/alunos/${id}`);
  }

  listarAgenda(): Observable<AgendamentoResponse[]> {
    return this.http.get<AgendamentoResponse[]>('/api/personal/agenda');
  }

  confirmarAgendamento(id: number): Observable<AgendamentoResponse> {
    return this.http.put<AgendamentoResponse>(`/api/agendamentos/${id}/confirmar`, {});
  }

  cancelarAgendamento(id: number): Observable<AgendamentoResponse> {
    return this.http.put<AgendamentoResponse>(`/api/agendamentos/${id}/cancelar`, {});
  }

  listarServicos(): Observable<ServicoResponse[]> {
    return this.http.get<ServicoResponse[]>('/api/personal/servicos');
  }

  criarServico(servico: ServicoRequest): Observable<ServicoResponse> {
    return this.http.post<ServicoResponse>('/api/personal/servicos', servico);
  }

  editarServico(id: number, servico: ServicoRequest): Observable<ServicoResponse> {
    return this.http.put<ServicoResponse>(`/api/personal/servicos/${id}`, servico);
  }

  removerServico(id: number): Observable<void> {
    return this.http.delete<void>(`/api/personal/servicos/${id}`);
  }

  criarPlano(plano: PlanoTreinoRequest): Observable<PlanoTreinoResponse> {
    return this.http.post<PlanoTreinoResponse>('/api/planos', plano);
  }

  adicionarExercicio(planoId: number, exercicio: TreinoExercicioRequest): Observable<TreinoExercicioResponse> {
    return this.http.post<TreinoExercicioResponse>(`/api/planos/${planoId}/exercicios`, exercicio);
  }

  registrarEvolucao(alunoId: number, evolucao: EvolucaoFisicaRequest): Observable<EvolucaoFisicaResponse> {
    return this.http.post<EvolucaoFisicaResponse>(`/api/alunos/${alunoId}/evolucao`, evolucao);
  }

  relatorioAluno(alunoId: number): Observable<EvolucaoFisicaResponse[]> {
    return this.http.get<EvolucaoFisicaResponse[]>(`/api/alunos/${alunoId}/relatorio`);
  }
}
