package br.com.FitBridge.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class AlunoRequest {
    private String nome;
    private String email;
    private String senha;
    private String telefone;
    private LocalDate dataNascimento;
    private String sexo;
    private Double pesoInicial;
    private Double altura;
    private String objetivo;
}
