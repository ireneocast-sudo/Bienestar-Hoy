package com.vidaactiva.app.entity;

import com.vidaactiva.app.entity.enums.EstadoMision;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

/**
 * Mision de "Bienestar Diario" (beber agua, caminar, estirar, etc.).
 * Al completarse otorga semillas de salud que hacen crecer el arbol virtual.
 */
@Entity
@Table(name = "misiones_diarias")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MisionDiaria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    private LocalDate fecha;

    private String titulo;
    private String icono;
    private String descripcion;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private EstadoMision estado = EstadoMision.PENDIENTE;

    @Builder.Default
    private int semillasOtorgadas = 2;
}
