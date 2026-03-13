package br.com.FitBridge.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDate;

@Data
public class PlanoTreinoRequest {
    @NotNull
    private Long alunoId;

    @NotBlank
    private String nome;

    private String descricao;
    private LocalDate dataInicio;
    private LocalDate dataFim;
    private Boolean ativo = true;
}
