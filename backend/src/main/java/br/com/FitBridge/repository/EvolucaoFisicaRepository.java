package br.com.FitBridge.repository;

import br.com.FitBridge.entity.EvolucaoFisica;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EvolucaoFisicaRepository extends JpaRepository<EvolucaoFisica, Long> {
    List<EvolucaoFisica> findByAlunoIdOrderByDataRegistroAsc(Long alunoId);
}
