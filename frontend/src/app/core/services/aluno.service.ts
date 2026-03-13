import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  PlanoTreinoResponse, EvolucaoFisicaResponse,
  ServicoResponse, AgendamentoRequest, AgendamentoResponse
} from '../../models/models';

@Injectable({ providedIn: 'root' })
export class AlunoService {
  constructor(private http: HttpClient) {}

  meuPlano(): Observable<PlanoTreinoResponse> {
    return this.http.get<PlanoTreinoResponse>('/api/aluno/plano');
  }

  minhaEvolucao(): Observable<EvolucaoFisicaResponse[]> {
    return this.http.get<EvolucaoFisicaResponse[]>('/api/aluno/evolucao');
  }

  listarServicos(): Observable<ServicoResponse[]> {
    return this.http.get<ServicoResponse[]>('/api/aluno/servicos');
  }

  agendar(request: AgendamentoRequest): Observable<AgendamentoResponse> {
    return this.http.post<AgendamentoResponse>('/api/aluno/agendamentos', request);
  }

  cancelarAgendamento(id: number): Observable<AgendamentoResponse> {
    return this.http.put<AgendamentoResponse>(`/api/aluno/agendamentos/${id}/cancelar`, {});
  }

  meusAgendamentos(): Observable<AgendamentoResponse[]> {
    return this.http.get<AgendamentoResponse[]>('/api/aluno/agendamentos');
  }
}
