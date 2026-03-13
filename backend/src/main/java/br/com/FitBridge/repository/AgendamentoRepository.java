package br.com.FitBridge.repository;

import br.com.FitBridge.entity.Agendamento;
import br.com.FitBridge.enums.StatusAgendamento;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AgendamentoRepository extends JpaRepository<Agendamento, Long> {
    List<Agendamento> findByAlunoId(Long alunoId);
    List<Agendamento> findByAlunoPersonalId(Long personalId);
    List<Agendamento> findByAlunoIdAndStatus(Long alunoId, StatusAgendamento status);
}
