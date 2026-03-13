package br.com.FitBridge.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AgendamentoRequest {
    @NotNull
    private Long servicoId;

    @NotNull
    private LocalDateTime dataHora;

    private String observacao;
}
