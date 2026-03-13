package br.com.FitBridge.dto;

import br.com.FitBridge.enums.StatusAgendamento;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AgendamentoResponse {
    private Long id;
    private Long alunoId;
    private String alunoNome;
    private Long servicoId;
    private String servicoNome;
    private LocalDateTime dataHora;
    private StatusAgendamento status;
    private String observacao;
    private LocalDateTime criadoEm;
}
