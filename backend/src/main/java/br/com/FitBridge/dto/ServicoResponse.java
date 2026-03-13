package br.com.FitBridge.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class ServicoResponse {
    private Long id;
    private String nome;
    private String descricao;
    private BigDecimal preco;
    private Integer duracaoMin;
    private Boolean ativo;
    private Long personalId;
    private String personalNome;
}
