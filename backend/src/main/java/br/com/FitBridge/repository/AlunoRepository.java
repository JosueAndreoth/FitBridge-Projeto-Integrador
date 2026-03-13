package br.com.FitBridge.repository;

import br.com.FitBridge.entity.Aluno;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AlunoRepository extends JpaRepository<Aluno, Long> {
    List<Aluno> findByPersonalId(Long personalId);
    Optional<Aluno> findByUsuarioId(Long usuarioId);
    Optional<Aluno> findByUsuarioEmail(String email);
}
