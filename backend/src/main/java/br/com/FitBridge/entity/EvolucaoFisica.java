package br.com.FitBridge.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "evolucoes_fisicas")
@Data
public class EvolucaoFisica {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "aluno_id", nullable = false)
    private Aluno aluno;

    @Column(name = "data_registro", nullable = false)
    private LocalDate dataRegistro;

    @Column(name = "peso_kg")
    private Double pesoKg;

    @Column(name = "peito_cm")
    private Double peitoCm;

    @Column(name = "cintura_cm")
    private Double cinturaCm;

    @Column(name = "quadril_cm")
    private Double quadrilCm;

    @Column(name = "braco_cm")
    private Double bracoCm;

    @Column(name = "coxa_cm")
    private Double coxaCm;

    @Column(columnDefinition = "TEXT")
    private String observacao;
}
