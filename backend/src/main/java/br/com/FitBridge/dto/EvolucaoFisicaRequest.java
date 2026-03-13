package br.com.FitBridge.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDate;

@Data
public class EvolucaoFisicaRequest {
    @NotNull
    private LocalDate dataRegistro;

    private Double pesoKg;
    private Double peitoCm;
    private Double cinturaCm;
    private Double quadrilCm;
    private Double bracoCm;
    private Double coxaCm;
    private String observacao;
}
