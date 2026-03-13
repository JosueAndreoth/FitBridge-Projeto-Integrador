package br.com.FitBridge.service;

import br.com.FitBridge.dto.*;
import br.com.FitBridge.entity.*;
import br.com.FitBridge.enums.StatusAgendamento;
import br.com.FitBridge.exception.ResourceNotFoundException;
import br.com.FitBridge.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AgendamentoService {

    private final AgendamentoRepository agendamentoRepository;
    private final AlunoRepository alunoRepository;
    private final ServicoRepository servicoRepository;
    private final PersonalTrainerRepository personalTrainerRepository;

    public List<AgendamentoResponse> listarPorPersonal(String email) {
        PersonalTrainer personal = personalTrainerRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Personal não encontrado"));
        return agendamentoRepository.findByAlunoPersonalId(personal.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<AgendamentoResponse> listarPorAluno(String email) {
        Aluno aluno = alunoRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
        return agendamentoRepository.findByAlunoId(aluno.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public AgendamentoResponse criar(AgendamentoRequest request, String email) {
        Aluno aluno = alunoRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
        Servico servico = servicoRepository.findById(request.getServicoId())
                .orElseThrow(() -> new ResourceNotFoundException("Serviço não encontrado"));

        Agendamento agendamento = new Agendamento();
        agendamento.setAluno(aluno);
        agendamento.setServico(servico);
        agendamento.setDataHora(request.getDataHora());
        agendamento.setObservacao(request.getObservacao());
        agendamento.setStatus(StatusAgendamento.PENDENTE);

        return toResponse(agendamentoRepository.save(agendamento));
    }

    public AgendamentoResponse confirmar(Long id) {
        return mudarStatus(id, StatusAgendamento.CONFIRMADO);
    }

    public AgendamentoResponse cancelar(Long id) {
        return mudarStatus(id, StatusAgendamento.CANCELADO);
    }

    public AgendamentoResponse cancelarPorAluno(Long id, String email) {
        Aluno aluno = alunoRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
        Agendamento agendamento = agendamentoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Agendamento não encontrado"));
        if (!agendamento.getAluno().getId().equals(aluno.getId())) {
            throw new IllegalArgumentException("Agendamento não pertence a este aluno");
        }
        agendamento.setStatus(StatusAgendamento.CANCELADO);
        return toResponse(agendamentoRepository.save(agendamento));
    }

    private AgendamentoResponse mudarStatus(Long id, StatusAgendamento status) {
        Agendamento agendamento = agendamentoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Agendamento não encontrado"));
        agendamento.setStatus(status);
        return toResponse(agendamentoRepository.save(agendamento));
    }

    private AgendamentoResponse toResponse(Agendamento a) {
        AgendamentoResponse r = new AgendamentoResponse();
        r.setId(a.getId());
        r.setAlunoId(a.getAluno().getId());
        r.setAlunoNome(a.getAluno().getUsuario().getNome());
        r.setServicoId(a.getServico().getId());
        r.setServicoNome(a.getServico().getNome());
        r.setDataHora(a.getDataHora());
        r.setStatus(a.getStatus());
        r.setObservacao(a.getObservacao());
        r.setCriadoEm(a.getCriadoEm());
        return r;
    }
}
