package br.com.FitBridge.repository;

import br.com.FitBridge.entity.PlanoTreino;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PlanoTreinoRepository extends JpaRepository<PlanoTreino, Long> {
    List<PlanoTreino> findByAlunoId(Long alunoId);
    Optional<PlanoTreino> findByAlunoIdAndAtivoTrue(Long alunoId);
    List<PlanoTreino> findByPersonalId(Long personalId);
}
