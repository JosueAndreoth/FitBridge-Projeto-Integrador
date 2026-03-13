package br.com.FitBridge.dto;

import br.com.FitBridge.enums.Perfil;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank
    private String nome;

    @NotBlank
    @Email
    private String email;

    @NotBlank
    private String senha;

    private String telefone;

    @NotNull
    private Perfil perfil;

    private String cref;
    private String especialidade;
    private String bio;
}
