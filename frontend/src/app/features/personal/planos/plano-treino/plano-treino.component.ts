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
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PersonalService } from '../../../../core/services/personal.service';
import { AlunoResponse, PlanoTreinoResponse } from '../../../../models/models';

@Component({
  selector: 'app-plano-treino',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatSelectModule, MatToolbarModule,
    MatIconModule, MatExpansionModule, MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/personal/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Planos de Treino</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card style="margin-bottom:24px">
        <mat-card-header><mat-card-title>Novo Plano</mat-card-title></mat-card-header>
        <mat-card-content>
          <form [formGroup]="planoForm" (ngSubmit)="criarPlano()">
            <mat-form-field class="full-width">
              <mat-label>Aluno</mat-label>
              <mat-select formControlName="alunoId">
                <mat-option *ngFor="let a of alunos" [value]="a.id">{{ a.nome }}</mat-option>
              </mat-select>
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Nome do Plano</mat-label>
              <input matInput formControlName="nome" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Descrição</mat-label>
              <textarea matInput formControlName="descricao" rows="2"></textarea>
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit">Criar Plano</button>
          </form>
        </mat-card-content>
      </mat-card>
      <mat-accordion>
        <mat-expansion-panel *ngFor="let p of planos">
          <mat-expansion-panel-header>
            <mat-panel-title>{{ p.nome }}</mat-panel-title>
            <mat-panel-description>{{ p.alunoNome }} — {{ p.ativo ? 'Ativo' : 'Inativo' }}</mat-panel-description>
          </mat-expansion-panel-header>
          <div *ngFor="let e of p.exercicios" class="exercicio-item">
            <strong>{{ e.exercicioNome }}</strong> — {{ e.diaSemana }}
            <span>{{ e.series }}x{{ e.repeticoes }} | {{ e.cargaKg }}kg | {{ e.descansoSeg }}s descanso</span>
          </div>
          <mat-card style="margin-top:16px">
            <mat-card-header><mat-card-title>Adicionar Exercício</mat-card-title></mat-card-header>
            <mat-card-content>
              <form [formGroup]="exercicioForm" (ngSubmit)="adicionarExercicio(p.id)">
                <mat-form-field class="full-width">
                  <mat-label>ID do Exercício</mat-label>
                  <input matInput type="number" formControlName="exercicioId" />
                </mat-form-field>
                <div style="display:flex;gap:12px;flex-wrap:wrap">
                  <mat-form-field style="width:80px">
                    <mat-label>Séries</mat-label>
                    <input matInput type="number" formControlName="series" />
                  </mat-form-field>
                  <mat-form-field style="width:80px">
                    <mat-label>Reps</mat-label>
                    <input matInput type="number" formControlName="repeticoes" />
                  </mat-form-field>
                  <mat-form-field style="width:80px">
                    <mat-label>Carga kg</mat-label>
                    <input matInput type="number" formControlName="cargaKg" />
                  </mat-form-field>
                  <mat-form-field style="width:100px">
                    <mat-label>Descanso (s)</mat-label>
                    <input matInput type="number" formControlName="descansoSeg" />
                  </mat-form-field>
                  <mat-form-field style="width:120px">
                    <mat-label>Dia</mat-label>
                    <mat-select formControlName="diaSemana">
                      <mat-option value="SEGUNDA">Segunda</mat-option>
                      <mat-option value="TERCA">Terça</mat-option>
                      <mat-option value="QUARTA">Quarta</mat-option>
                      <mat-option value="QUINTA">Quinta</mat-option>
                      <mat-option value="SEXTA">Sexta</mat-option>
                      <mat-option value="SABADO">Sábado</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
                <button mat-raised-button color="accent" type="submit">Adicionar</button>
              </form>
            </mat-card-content>
          </mat-card>
        </mat-expansion-panel>
      </mat-accordion>
    </div>
  `,
  styles: [`.full-width { width: 100%; margin-bottom: 12px; } .exercicio-item { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #eee; }`]
})
export class PlanoTreinoComponent implements OnInit {
  alunos: AlunoResponse[] = [];
  planos: PlanoTreinoResponse[] = [];

  planoForm = this.fb.group({
    alunoId: [null as number | null, Validators.required],
    nome: ['', Validators.required],
    descricao: [''],
    ativo: [true]
  });

  exercicioForm = this.fb.group({
    exercicioId: [null as number | null, Validators.required],
    series: [3], repeticoes: [10], cargaKg: [null as number | null],
    descansoSeg: [60], diaSemana: ['SEGUNDA']
  });

  constructor(private fb: FormBuilder, private personalService: PersonalService,
              private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.personalService.listarAlunos().subscribe(a => this.alunos = a);
  }

  criarPlano(): void {
    if (this.planoForm.invalid) return;
    this.personalService.criarPlano(this.planoForm.value as any).subscribe({
      next: p => {
        this.planos.push(p);
        this.planoForm.reset({ ativo: true });
        this.snack.open('Plano criado', 'Fechar', { duration: 2000 });
      },
      error: () => this.snack.open('Erro ao criar plano', 'Fechar', { duration: 3000 })
    });
  }

  adicionarExercicio(planoId: number): void {
    if (this.exercicioForm.invalid) return;
    this.personalService.adicionarExercicio(planoId, this.exercicioForm.value as any).subscribe({
      next: ex => {
        const p = this.planos.find(x => x.id === planoId);
        if (p) p.exercicios.push(ex);
        this.snack.open('Exercício adicionado', 'Fechar', { duration: 2000 });
      },
      error: () => this.snack.open('Erro ao adicionar exercício', 'Fechar', { duration: 3000 })
    });
  }
}
