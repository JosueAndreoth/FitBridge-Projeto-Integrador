package br.com.FitBridge.repository;

import br.com.FitBridge.entity.Servico;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServicoRepository extends JpaRepository<Servico, Long> {
    List<Servico> findByPersonalId(Long personalId);
    List<Servico> findByPersonalIdAndAtivoTrue(Long personalId);
}
