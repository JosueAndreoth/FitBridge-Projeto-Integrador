package br.com.FitBridge.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "treino_exercicios")
@Data
public class TreinoExercicio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "plano_id", nullable = false)
    private PlanoTreino plano;

    @ManyToOne
    @JoinColumn(name = "exercicio_id", nullable = false)
    private Exercicio exercicio;

    private Integer series;
    private Integer repeticoes;

    @Column(name = "carga_kg")
    private Double cargaKg;

    @Column(name = "descanso_seg")
    private Integer descansoSeg;

    @Column(name = "dia_semana")
    private String diaSemana;
}
