package br.com.FitBridge.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class EvolucaoFisicaResponse {
    private Long id;
    private Long alunoId;
    private String alunoNome;
    private LocalDate dataRegistro;
    private Double pesoKg;
    private Double peitoCm;
    private Double cinturaCm;
    private Double quadrilCm;
    private Double bracoCm;
    private Double coxaCm;
    private String observacao;
}
