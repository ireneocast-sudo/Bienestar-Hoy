package com.vidaactiva.app.entity;

import com.vidaactiva.app.entity.enums.TipoObjetivo;
import jakarta.persistence.*;
import lombok.*;

/** Relacion N:M entre Usuario y sus objetivos seleccionados en la evaluacion. */
@Entity
@Table(name = "objetivos_usuario")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ObjetivoUsuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @Enumerated(EnumType.STRING)
    private TipoObjetivo objetivo;

    @Builder.Default
    private int prioridad = 1;
}
