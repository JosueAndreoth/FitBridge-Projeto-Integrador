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
public class PlanoTreinoService {

    private final PlanoTreinoRepository planoTreinoRepository;
    private final TreinoExercicioRepository treinoExercicioRepository;
    private final AlunoRepository alunoRepository;
    private final ExercicioRepository exercicioRepository;
    private final PersonalTrainerRepository personalTrainerRepository;

    public PlanoTreinoResponse criar(PlanoTreinoRequest request, String email) {
        PersonalTrainer personal = personalTrainerRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Personal não encontrado"));
        Aluno aluno = alunoRepository.findById(request.getAlunoId())
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));

        PlanoTreino plano = new PlanoTreino();
        plano.setAluno(aluno);
        plano.setPersonal(personal);
        plano.setNome(request.getNome());
        plano.setDescricao(request.getDescricao());
        plano.setDataInicio(request.getDataInicio());
        plano.setDataFim(request.getDataFim());
        plano.setAtivo(request.getAtivo() != null ? request.getAtivo() : true);

        return toResponse(planoTreinoRepository.save(plano));
    }

    public TreinoExercicioResponse adicionarExercicio(Long planoId, TreinoExercicioRequest request) {
        PlanoTreino plano = planoTreinoRepository.findById(planoId)
                .orElseThrow(() -> new ResourceNotFoundException("Plano não encontrado"));
        Exercicio exercicio = exercicioRepository.findById(request.getExercicioId())
                .orElseThrow(() -> new ResourceNotFoundException("Exercício não encontrado"));

        TreinoExercicio te = new TreinoExercicio();
        te.setPlano(plano);
        te.setExercicio(exercicio);
        te.setSeries(request.getSeries());
        te.setRepeticoes(request.getRepeticoes());
        te.setCargaKg(request.getCargaKg());
        te.setDescansoSeg(request.getDescansoSeg());
        te.setDiaSemana(request.getDiaSemana());

        TreinoExercicio saved = treinoExercicioRepository.save(te);
        return toExercicioResponse(saved);
    }

    public PlanoTreinoResponse buscarPlanoAtivoAluno(String email) {
        Aluno aluno = alunoRepository.findByUsuarioEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
        PlanoTreino plano = planoTreinoRepository.findByAlunoIdAndAtivoTrue(aluno.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Nenhum plano ativo encontrado"));
        return toResponse(plano);
    }

    private PlanoTreinoResponse toResponse(PlanoTreino p) {
        PlanoTreinoResponse r = new PlanoTreinoResponse();
        r.setId(p.getId());
        r.setAlunoId(p.getAluno().getId());
        r.setAlunoNome(p.getAluno().getUsuario().getNome());
        r.setPersonalId(p.getPersonal().getId());
        r.setPersonalNome(p.getPersonal().getUsuario().getNome());
        r.setNome(p.getNome());
        r.setDescricao(p.getDescricao());
        r.setDataInicio(p.getDataInicio());
        r.setDataFim(p.getDataFim());
        r.setAtivo(p.getAtivo());
        r.setExercicios(treinoExercicioRepository.findByPlanoId(p.getId())
                .stream().map(this::toExercicioResponse).collect(Collectors.toList()));
        return r;
    }

    private TreinoExercicioResponse toExercicioResponse(TreinoExercicio te) {
        TreinoExercicioResponse r = new TreinoExercicioResponse();
        r.setId(te.getId());
        r.setExercicioId(te.getExercicio().getId());
        r.setExercicioNome(te.getExercicio().getNome());
        r.setGrupoMuscular(te.getExercicio().getGrupoMuscular());
        r.setSeries(te.getSeries());
        r.setRepeticoes(te.getRepeticoes());
        r.setCargaKg(te.getCargaKg());
        r.setDescansoSeg(te.getDescansoSeg());
        r.setDiaSemana(te.getDiaSemana());
        return r;
    }
}
