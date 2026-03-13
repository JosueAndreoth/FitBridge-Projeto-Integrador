package br.com.FitBridge.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "exercicios")
@Data
public class Exercicio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nome;

    @Column(name = "grupo_muscular")
    private String grupoMuscular;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    @Column(name = "video_url")
    private String videoUrl;
}
