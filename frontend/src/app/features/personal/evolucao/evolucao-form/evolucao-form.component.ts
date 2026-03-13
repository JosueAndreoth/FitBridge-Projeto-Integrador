import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PersonalService } from '../../../../core/services/personal.service';

@Component({
  selector: 'app-evolucao-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatToolbarModule, MatIconModule, MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/personal/alunos"><mat-icon>arrow_back</mat-icon></button>
      <span>Registrar Evolução Física</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card style="max-width:600px;margin:auto">
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <mat-form-field class="full-width">
              <mat-label>Data do Registro</mat-label>
              <input matInput type="date" formControlName="dataRegistro" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Peso (kg)</mat-label>
              <input matInput type="number" step="0.1" formControlName="pesoKg" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Peito (cm)</mat-label>
              <input matInput type="number" step="0.1" formControlName="peitoCm" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Cintura (cm)</mat-label>
              <input matInput type="number" step="0.1" formControlName="cinturaCm" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Quadril (cm)</mat-label>
              <input matInput type="number" step="0.1" formControlName="quadrilCm" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Braço (cm)</mat-label>
              <input matInput type="number" step="0.1" formControlName="bracoCm" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Coxa (cm)</mat-label>
              <input matInput type="number" step="0.1" formControlName="coxaCm" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Observação</mat-label>
              <textarea matInput formControlName="observacao" rows="3"></textarea>
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit" [disabled]="loading">Registrar</button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`.full-width { width: 100%; margin-bottom: 12px; }`]
})
export class EvolucaoFormComponent implements OnInit {
  alunoId!: number;
  loading = false;

  form = this.fb.group({
    dataRegistro: ['', Validators.required],
    pesoKg: [null as number | null],
    peitoCm: [null as number | null],
    cinturaCm: [null as number | null],
    quadrilCm: [null as number | null],
    bracoCm: [null as number | null],
    coxaCm: [null as number | null],
    observacao: ['']
  });

  constructor(private fb: FormBuilder, private route: ActivatedRoute,
              private personalService: PersonalService, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.alunoId = +this.route.snapshot.paramMap.get('id')!;
  }

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.personalService.registrarEvolucao(this.alunoId, this.form.value as any).subscribe({
      next: () => {
        this.snack.open('Evolução registrada com sucesso', 'Fechar', { duration: 2000 });
        this.form.reset();
        this.loading = false;
      },
      error: () => {
        this.snack.open('Erro ao registrar evolução', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}
