package br.com.FitBridge.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class PlanoTreinoResponse {
    private Long id;
    private Long alunoId;
    private String alunoNome;
    private Long personalId;
    private String personalNome;
    private String nome;
    private String descricao;
    private LocalDate dataInicio;
    private LocalDate dataFim;
    private Boolean ativo;
    private List<TreinoExercicioResponse> exercicios;
}
