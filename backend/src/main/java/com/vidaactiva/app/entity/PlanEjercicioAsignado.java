package com.vidaactiva.app.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "plan_ejercicios_asignados")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlanEjercicioAsignado {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "semana_id", nullable = false)
    private PlanSemana semana;

    @ManyToOne
    @JoinColumn(name = "ejercicio_id", nullable = false)
    private Ejercicio ejercicio;

    /** Dia de la semana (1=lunes ... 7=domingo). */
    private int diaSemana;

    private int ordenEnDia;
}
