package com.vidaactiva.app.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "plan_semanas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlanSemana {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "plan_id", nullable = false)
    private PlanEntrenamiento plan;

    /** Numero de semana dentro del plan (1, 2, 3...). */
    private int numeroSemana;

    /** Minutos diarios objetivo para esta semana (progresion gradual). */
    private int minutosDiariosObjetivo;

    @OneToMany(mappedBy = "semana", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<PlanEjercicioAsignado> ejerciciosAsignados = new ArrayList<>();
}
