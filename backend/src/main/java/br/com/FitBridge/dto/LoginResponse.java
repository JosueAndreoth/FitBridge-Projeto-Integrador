package br.com.FitBridge.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {
    private String token;
    private String perfil;
    private String nome;
    private String email;
}
