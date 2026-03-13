package br.com.FitBridge.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class TreinoExercicioRequest {
    @NotNull
    private Long exercicioId;

    private Integer series;
    private Integer repeticoes;
    private Double cargaKg;
    private Integer descansoSeg;
    private String diaSemana;
}
