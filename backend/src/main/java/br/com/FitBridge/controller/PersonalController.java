package br.com.FitBridge.controller;

import br.com.FitBridge.dto.*;
import br.com.FitBridge.service.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequiredArgsConstructor
@Tag(name = "Personal Trainer")
@SecurityRequirement(name = "bearerAuth")
public class PersonalController {

    private final PersonalService personalService;
    private final AgendamentoService agendamentoService;
    private final ServicoService servicoService;
    private final PlanoTreinoService planoTreinoService;
    private final EvolucaoFisicaService evolucaoFisicaService;

    @GetMapping("/api/personal/alunos")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Listar alunos do personal")
    public ResponseEntity<List<AlunoResponse>> listarAlunos(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(personalService.listarAlunos(user.getUsername()));
    }

    @PostMapping("/api/personal/alunos")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Cadastrar aluno")
    public ResponseEntity<AlunoResponse> cadastrarAluno(@RequestBody AlunoRequest request,
                                                         @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(personalService.cadastrarAluno(request, user.getUsername()));
    }

    @PutMapping("/api/personal/alunos/{id}")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Editar aluno")
    public ResponseEntity<AlunoResponse> editarAluno(@PathVariable Long id,
                                                      @RequestBody AlunoRequest request,
                                                      @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(personalService.editarAluno(id, request, user.getUsername()));
    }

    @DeleteMapping("/api/personal/alunos/{id}")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Remover aluno")
    public ResponseEntity<Void> removerAluno(@PathVariable Long id,
                                              @AuthenticationPrincipal UserDetails user) {
        personalService.removerAluno(id, user.getUsername());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/api/personal/agenda")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Listar agenda do personal")
    public ResponseEntity<List<AgendamentoResponse>> listarAgenda(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(agendamentoService.listarPorPersonal(user.getUsername()));
    }

    @PutMapping("/api/agendamentos/{id}/confirmar")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Confirmar sessão")
    public ResponseEntity<AgendamentoResponse> confirmar(@PathVariable Long id) {
        return ResponseEntity.ok(agendamentoService.confirmar(id));
    }

    @PutMapping("/api/agendamentos/{id}/cancelar")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Cancelar sessão")
    public ResponseEntity<AgendamentoResponse> cancelar(@PathVariable Long id) {
        return ResponseEntity.ok(agendamentoService.cancelar(id));
    }

    @GetMapping("/api/personal/servicos")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Listar serviços do personal")
    public ResponseEntity<List<ServicoResponse>> listarServicos(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(servicoService.listarPorPersonal(user.getUsername()));
    }

    @PostMapping("/api/personal/servicos")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Criar serviço")
    public ResponseEntity<ServicoResponse> criarServico(@RequestBody ServicoRequest request,
                                                         @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(servicoService.criar(request, user.getUsername()));
    }

    @PutMapping("/api/personal/servicos/{id}")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Editar serviço")
    public ResponseEntity<ServicoResponse> editarServico(@PathVariable Long id,
                                                          @RequestBody ServicoRequest request,
                                                          @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(servicoService.editar(id, request, user.getUsername()));
    }

    @DeleteMapping("/api/personal/servicos/{id}")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Remover serviço")
    public ResponseEntity<Void> removerServico(@PathVariable Long id,
                                                @AuthenticationPrincipal UserDetails user) {
        servicoService.remover(id, user.getUsername());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/api/planos")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Criar plano de treino")
    public ResponseEntity<PlanoTreinoResponse> criarPlano(@RequestBody PlanoTreinoRequest request,
                                                           @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(planoTreinoService.criar(request, user.getUsername()));
    }

    @PostMapping("/api/planos/{id}/exercicios")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Adicionar exercício ao plano")
    public ResponseEntity<TreinoExercicioResponse> adicionarExercicio(@PathVariable Long id,
                                                                       @RequestBody TreinoExercicioRequest request) {
        return ResponseEntity.ok(planoTreinoService.adicionarExercicio(id, request));
    }

    @PostMapping("/api/alunos/{id}/evolucao")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Registrar evolução física do aluno")
    public ResponseEntity<EvolucaoFisicaResponse> registrarEvolucao(@PathVariable Long id,
                                                                      @RequestBody EvolucaoFisicaRequest request) {
        return ResponseEntity.ok(evolucaoFisicaService.registrar(id, request));
    }

    @GetMapping("/api/alunos/{id}/relatorio")
    @PreAuthorize("hasRole('PERSONAL')")
    @Operation(summary = "Relatório de desempenho do aluno")
    public ResponseEntity<List<EvolucaoFisicaResponse>> relatorio(@PathVariable Long id) {
        return ResponseEntity.ok(evolucaoFisicaService.buscarHistorico(id));
    }
}
