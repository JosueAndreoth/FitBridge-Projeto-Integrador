package br.com.FitBridge.service;

import br.com.FitBridge.dto.*;
import br.com.FitBridge.entity.*;
import br.com.FitBridge.exception.ResourceNotFoundException;
import br.com.FitBridge.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ServicoService {

    private final ServicoRepository servicoRepository;
    private final PersonalTrainerRepository personalTrainerRepository;

    private PersonalTrainer getPersonal(String email) {
        return personalTrainerRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Personal não encontrado"));
    }

    public List<ServicoResponse> listarPorPersonal(String email) {
        PersonalTrainer personal = getPersonal(email);
        return servicoRepository.findByPersonalId(personal.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ServicoResponse> listarAtivos(String email) {
        Aluno aluno = null;
        return servicoRepository.findAll()
                .stream().filter(s -> Boolean.TRUE.equals(s.getAtivo()))
                .map(this::toResponse).collect(Collectors.toList());
    }

    public ServicoResponse criar(ServicoRequest request, String email) {
        PersonalTrainer personal = getPersonal(email);
        Servico servico = new Servico();
        servico.setPersonal(personal);
        servico.setNome(request.getNome());
        servico.setDescricao(request.getDescricao());
        servico.setPreco(request.getPreco());
        servico.setDuracaoMin(request.getDuracaoMin());
        servico.setAtivo(request.getAtivo() != null ? request.getAtivo() : true);
        return toResponse(servicoRepository.save(servico));
    }

    public ServicoResponse editar(Long id, ServicoRequest request, String email) {
        PersonalTrainer personal = getPersonal(email);
        Servico servico = servicoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Serviço não encontrado"));
        if (!servico.getPersonal().getId().equals(personal.getId())) {
            throw new IllegalArgumentException("Serviço não pertence a este personal");
        }
        servico.setNome(request.getNome());
        servico.setDescricao(request.getDescricao());
        servico.setPreco(request.getPreco());
        servico.setDuracaoMin(request.getDuracaoMin());
        if (request.getAtivo() != null) servico.setAtivo(request.getAtivo());
        return toResponse(servicoRepository.save(servico));
    }

    public void remover(Long id, String email) {
        PersonalTrainer personal = getPersonal(email);
        Servico servico = servicoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Serviço não encontrado"));
        if (!servico.getPersonal().getId().equals(personal.getId())) {
            throw new IllegalArgumentException("Serviço não pertence a este personal");
        }
        servicoRepository.delete(servico);
    }

    private ServicoResponse toResponse(Servico s) {
        ServicoResponse r = new ServicoResponse();
        r.setId(s.getId());
        r.setNome(s.getNome());
        r.setDescricao(s.getDescricao());
        r.setPreco(s.getPreco());
        r.setDuracaoMin(s.getDuracaoMin());
        r.setAtivo(s.getAtivo());
        r.setPersonalId(s.getPersonal().getId());
        r.setPersonalNome(s.getPersonal().getUsuario().getNome());
        return r;
    }
}
