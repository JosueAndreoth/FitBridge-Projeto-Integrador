import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-acesso-negado',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="container">
      <mat-card class="card">
        <mat-card-content>
          <mat-icon color="warn" style="font-size:64px;height:64px;width:64px">lock</mat-icon>
          <h1>Acesso Negado</h1>
          <p>Você não tem permissão para acessar esta página.</p>
          <a mat-raised-button color="primary" routerLink="/login">Voltar ao Login</a>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .container { display: flex; justify-content: center; align-items: center; height: 100vh; }
    .card { text-align: center; padding: 32px; }
    h1 { margin: 16px 0 8px; }
  `]
})
export class AcessoNegadoComponent {}
