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
@RequestMapping("/api/aluno")
@RequiredArgsConstructor
@Tag(name = "Aluno")
@SecurityRequirement(name = "bearerAuth")
public class AlunoController {

    private final PlanoTreinoService planoTreinoService;
    private final EvolucaoFisicaService evolucaoFisicaService;
    private final ServicoService servicoService;
    private final AgendamentoService agendamentoService;

    @GetMapping("/plano")
    @PreAuthorize("hasRole('ALUNO')")
    @Operation(summary = "Visualizar plano de treino ativo")
    public ResponseEntity<PlanoTreinoResponse> meuPlano(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(planoTreinoService.buscarPlanoAtivoAluno(user.getUsername()));
    }

    @GetMapping("/evolucao")
    @PreAuthorize("hasRole('ALUNO')")
    @Operation(summary = "Histórico de evolução física")
    public ResponseEntity<List<EvolucaoFisicaResponse>> minhaEvolucao(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(evolucaoFisicaService.buscarHistoricoAluno(user.getUsername()));
    }

    @GetMapping("/servicos")
    @PreAuthorize("hasRole('ALUNO')")
    @Operation(summary = "Listar serviços disponíveis")
    public ResponseEntity<List<ServicoResponse>> servicos(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(servicoService.listarAtivos(user.getUsername()));
    }

    @PostMapping("/agendamentos")
    @PreAuthorize("hasRole('ALUNO')")
    @Operation(summary = "Agendar sessão")
    public ResponseEntity<AgendamentoResponse> agendar(@RequestBody AgendamentoRequest request,
                                                        @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(agendamentoService.criar(request, user.getUsername()));
    }

    @PutMapping("/agendamentos/{id}/cancelar")
    @PreAuthorize("hasRole('ALUNO')")
    @Operation(summary = "Cancelar agendamento")
    public ResponseEntity<AgendamentoResponse> cancelarAgendamento(@PathVariable Long id,
                                                                    @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(agendamentoService.cancelarPorAluno(id, user.getUsername()));
    }

    @GetMapping("/agendamentos")
    @PreAuthorize("hasRole('ALUNO')")
    @Operation(summary = "Meus agendamentos")
    public ResponseEntity<List<AgendamentoResponse>> meusAgendamentos(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(agendamentoService.listarPorAluno(user.getUsername()));
    }
}
