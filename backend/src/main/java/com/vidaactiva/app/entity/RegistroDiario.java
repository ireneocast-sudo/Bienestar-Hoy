package com.vidaactiva.app.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

/** Registro agregado del dia: minutos ejercitados, agua tomada, tiempo sentado, etc. */
@Entity
@Table(name = "registros_diarios", uniqueConstraints = @UniqueConstraint(columnNames = {"usuario_id", "fecha"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegistroDiario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    private LocalDate fecha;

    @Builder.Default
    private int minutosEjercitados = 0;

    @Builder.Default
    private int vasosAgua = 0;

    @Builder.Default
    private int minutosSentado = 0;

    @Builder.Default
    private int minutosActivo = 0;

    private Double pesoKg;
    private Double circunferenciaCinturaCm;
    private Double circunferenciaCaderaCm;
}
