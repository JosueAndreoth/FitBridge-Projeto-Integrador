package br.com.FitBridge.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "personal_trainers")
@Data
public class PersonalTrainer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    private String cref;
    private String especialidade;

    @Column(columnDefinition = "TEXT")
    private String bio;
}
