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
public class EvolucaoFisicaService {

    private final EvolucaoFisicaRepository evolucaoFisicaRepository;
    private final AlunoRepository alunoRepository;

    public EvolucaoFisicaResponse registrar(Long alunoId, EvolucaoFisicaRequest request) {
        Aluno aluno = alunoRepository.findById(alunoId)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));

        EvolucaoFisica evolucao = new EvolucaoFisica();
        evolucao.setAluno(aluno);
        evolucao.setDataRegistro(request.getDataRegistro());
        evolucao.setPesoKg(request.getPesoKg());
        evolucao.setPeitoCm(request.getPeitoCm());
        evolucao.setCinturaCm(request.getCinturaCm());
        evolucao.setQuadrilCm(request.getQuadrilCm());
        evolucao.setBracoCm(request.getBracoCm());
        evolucao.setCoxaCm(request.getCoxaCm());
        evolucao.setObservacao(request.getObservacao());

        return toResponse(evolucaoFisicaRepository.save(evolucao));
    }

    public List<EvolucaoFisicaResponse> buscarHistorico(Long alunoId) {
        return evolucaoFisicaRepository.findByAlunoIdOrderByDataRegistroAsc(alunoId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EvolucaoFisicaResponse> buscarHistoricoAluno(String email) {
        Aluno aluno = alunoRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
        return buscarHistorico(aluno.getId());
    }

    private EvolucaoFisicaResponse toResponse(EvolucaoFisica e) {
        EvolucaoFisicaResponse r = new EvolucaoFisicaResponse();
        r.setId(e.getId());
        r.setAlunoId(e.getAluno().getId());
        r.setAlunoNome(e.getAluno().getUsuario().getNome());
        r.setDataRegistro(e.getDataRegistro());
        r.setPesoKg(e.getPesoKg());
        r.setPeitoCm(e.getPeitoCm());
        r.setCinturaCm(e.getCinturaCm());
        r.setQuadrilCm(e.getQuadrilCm());
        r.setBracoCm(e.getBracoCm());
        r.setCoxaCm(e.getCoxaCm());
        r.setObservacao(e.getObservacao());
        return r;
    }
}
