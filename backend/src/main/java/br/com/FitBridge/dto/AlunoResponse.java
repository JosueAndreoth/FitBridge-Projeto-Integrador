package br.com.FitBridge.dto;

import br.com.FitBridge.enums.Perfil;
import lombok.Data;
import java.time.LocalDate;

@Data
public class AlunoResponse {
    private Long id;
    private Long usuarioId;
    private String nome;
    private String email;
    private String telefone;
    private LocalDate dataNascimento;
    private String sexo;
    private Double pesoInicial;
    private Double altura;
    private String objetivo;
    private Perfil perfil;
}
