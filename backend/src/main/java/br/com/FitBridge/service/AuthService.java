package br.com.FitBridge.service;

import br.com.FitBridge.dto.*;
import br.com.FitBridge.entity.*;
import br.com.FitBridge.enums.Perfil;
import br.com.FitBridge.exception.ResourceNotFoundException;
import br.com.FitBridge.repository.*;
import br.com.FitBridge.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PersonalTrainerRepository personalTrainerRepository;
    private final AlunoRepository alunoRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getSenha())
        );
        Usuario usuario = usuarioRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));
        String token = jwtUtil.generateToken(usuario.getEmail(), usuario.getPerfil().name());
        return new LoginResponse(token, usuario.getPerfil().name(), usuario.getNome(), usuario.getEmail());
    }

    public LoginResponse register(RegisterRequest request) {
        if (usuarioRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email já cadastrado");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(request.getNome());
        usuario.setEmail(request.getEmail());
        usuario.setSenhaHash(passwordEncoder.encode(request.getSenha()));
        usuario.setTelefone(request.getTelefone());
        usuario.setPerfil(request.getPerfil());
        usuarioRepository.save(usuario);

        if (request.getPerfil() == Perfil.PERSONAL) {
            PersonalTrainer personal = new PersonalTrainer();
            personal.setUsuario(usuario);
            personal.setCref(request.getCref());
            personal.setEspecialidade(request.getEspecialidade());
            personal.setBio(request.getBio());
            personalTrainerRepository.save(personal);
        }

        String token = jwtUtil.generateToken(usuario.getEmail(), usuario.getPerfil().name());
        return new LoginResponse(token, usuario.getPerfil().name(), usuario.getNome(), usuario.getEmail());
    }
}
