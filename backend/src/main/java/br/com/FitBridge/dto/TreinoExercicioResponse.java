package br.com.FitBridge.dto;

import lombok.Data;

@Data
public class TreinoExercicioResponse {
    private Long id;
    private Long exercicioId;
    private String exercicioNome;
    private String grupoMuscular;
    private Integer series;
    private Integer repeticoes;
    private Double cargaKg;
    private Integer descansoSeg;
    private String diaSemana;
}
