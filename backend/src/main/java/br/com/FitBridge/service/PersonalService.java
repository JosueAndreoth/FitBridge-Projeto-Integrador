package br.com.FitBridge.service;

import br.com.FitBridge.dto.*;
import br.com.FitBridge.entity.*;
import br.com.FitBridge.enums.Perfil;
import br.com.FitBridge.exception.ResourceNotFoundException;
import br.com.FitBridge.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PersonalService {

    private final AlunoRepository alunoRepository;
    private final PersonalTrainerRepository personalTrainerRepository;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    private PersonalTrainer getPersonalByEmail(String email) {
        return personalTrainerRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Personal trainer não encontrado"));
    }

    public List<AlunoResponse> listarAlunos(String email) {
        PersonalTrainer personal = getPersonalByEmail(email);
        return alunoRepository.findByPersonalId(personal.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public AlunoResponse cadastrarAluno(AlunoRequest request, String email) {
        PersonalTrainer personal = getPersonalByEmail(email);

        if (usuarioRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email já cadastrado");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(request.getNome());
        usuario.setEmail(request.getEmail());
        usuario.setSenhaHash(passwordEncoder.encode(request.getSenha() != null ? request.getSenha() : "aluno123"));
        usuario.setTelefone(request.getTelefone());
        usuario.setPerfil(Perfil.ALUNO);
        usuarioRepository.save(usuario);

        Aluno aluno = new Aluno();
        aluno.setUsuario(usuario);
        aluno.setPersonal(personal);
        aluno.setDataNascimento(request.getDataNascimento());
        aluno.setSexo(request.getSexo());
        aluno.setPesoInicial(request.getPesoInicial());
        aluno.setAltura(request.getAltura());
        aluno.setObjetivo(request.getObjetivo());
        alunoRepository.save(aluno);

        return toResponse(aluno);
    }

    public AlunoResponse editarAluno(Long id, AlunoRequest request, String email) {
        PersonalTrainer personal = getPersonalByEmail(email);
        Aluno aluno = alunoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
        if (!aluno.getPersonal().getId().equals(personal.getId())) {
            throw new IllegalArgumentException("Aluno não pertence a este personal");
        }

        aluno.setDataNascimento(request.getDataNascimento());
        aluno.setSexo(request.getSexo());
        aluno.setPesoInicial(request.getPesoInicial());
        aluno.setAltura(request.getAltura());
        aluno.setObjetivo(request.getObjetivo());

        Usuario usuario = aluno.getUsuario();
        if (request.getNome() != null) usuario.setNome(request.getNome());
        if (request.getTelefone() != null) usuario.setTelefone(request.getTelefone());
        usuarioRepository.save(usuario);

        return toResponse(alunoRepository.save(aluno));
    }

    public void removerAluno(Long id, String email) {
        PersonalTrainer personal = getPersonalByEmail(email);
        Aluno aluno = alunoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
        if (!aluno.getPersonal().getId().equals(personal.getId())) {
            throw new IllegalArgumentException("Aluno não pertence a este personal");
        }
        alunoRepository.delete(aluno);
    }

    private AlunoResponse toResponse(Aluno aluno) {
        AlunoResponse r = new AlunoResponse();
        r.setId(aluno.getId());
        r.setUsuarioId(aluno.getUsuario().getId());
        r.setNome(aluno.getUsuario().getNome());
        r.setEmail(aluno.getUsuario().getEmail());
        r.setTelefone(aluno.getUsuario().getTelefone());
        r.setDataNascimento(aluno.getDataNascimento());
        r.setSexo(aluno.getSexo());
        r.setPesoInicial(aluno.getPesoInicial());
        r.setAltura(aluno.getAltura());
        r.setObjetivo(aluno.getObjetivo());
        r.setPerfil(aluno.getUsuario().getPerfil());
        return r;
    }
}
