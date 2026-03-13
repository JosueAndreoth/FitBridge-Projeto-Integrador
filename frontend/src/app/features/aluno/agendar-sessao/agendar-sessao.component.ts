import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AlunoService } from '../../../core/services/aluno.service';
import { ServicoResponse } from '../../../models/models';

@Component({
  selector: 'app-agendar-sessao',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatSelectModule, MatToolbarModule,
    MatIconModule, MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/aluno/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Agendar Sessão</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card style="max-width:500px;margin:auto">
        <mat-card-header><mat-card-title>Nova Sessão</mat-card-title></mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <mat-form-field class="full-width">
              <mat-label>Serviço</mat-label>
              <mat-select formControlName="servicoId">
                <mat-option *ngFor="let s of servicos" [value]="s.id">
                  {{ s.nome }} — R$ {{ s.preco | number:'1.2-2' }} ({{ s.duracaoMin }} min)
                </mat-option>
              </mat-select>
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Data e Hora</mat-label>
              <input matInput type="datetime-local" formControlName="dataHora" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Observação</mat-label>
              <textarea matInput formControlName="observacao" rows="3"></textarea>
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid || loading">
              Agendar
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`.full-width { width: 100%; margin-bottom: 12px; }`]
})
export class AgendarSessaoComponent implements OnInit {
  servicos: ServicoResponse[] = [];
  loading = false;

  form = this.fb.group({
    servicoId: [null as number | null, Validators.required],
    dataHora: ['', Validators.required],
    observacao: ['']
  });

  constructor(private fb: FormBuilder, private alunoService: AlunoService,
              private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.alunoService.listarServicos().subscribe(s => this.servicos = s);
  }

  submit(): void {
    this.loading = true;
    const val = this.form.value;
    this.alunoService.agendar({
      servicoId: val.servicoId!,
      dataHora: val.dataHora!,
      observacao: val.observacao || undefined
    }).subscribe({
      next: () => {
        this.snack.open('Sessão agendada com sucesso!', 'Fechar', { duration: 3000 });
        this.form.reset();
        this.loading = false;
      },
      error: err => {
        this.snack.open(err.error?.message || 'Erro ao agendar', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}
