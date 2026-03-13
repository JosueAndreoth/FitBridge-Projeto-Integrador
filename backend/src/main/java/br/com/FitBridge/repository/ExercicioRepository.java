package br.com.FitBridge.repository;

import br.com.FitBridge.entity.Exercicio;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExercicioRepository extends JpaRepository<Exercicio, Long> {
    List<Exercicio> findByGrupoMuscular(String grupoMuscular);
}
