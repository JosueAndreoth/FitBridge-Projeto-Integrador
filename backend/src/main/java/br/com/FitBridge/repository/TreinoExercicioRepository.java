package br.com.FitBridge.repository;

import br.com.FitBridge.entity.TreinoExercicio;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TreinoExercicioRepository extends JpaRepository<TreinoExercicio, Long> {
    List<TreinoExercicio> findByPlanoId(Long planoId);
    List<TreinoExercicio> findByPlanoIdAndDiaSemana(Long planoId, String diaSemana);
}
