package com.vidaactiva.app.entity;

import com.vidaactiva.app.entity.enums.NivelUsuario;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "usuarios")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String passwordHash;

    @Column(nullable = false)
    private String nombre;

    private LocalDate fechaNacimiento;

    @Enumerated(EnumType.STRING)
    private NivelUsuario nivelActual;

    @Column(nullable = false)
    private LocalDateTime fechaRegistro;

    @Column(nullable = false)
    private boolean evaluacionCompletada;

    @Builder.Default
    private int rachaDiasConsecutivos = 0;

    @Builder.Default
    private int semillasSalud = 0;

    @PrePersist
    public void prePersist() {
        if (fechaRegistro == null) {
            fechaRegistro = LocalDateTime.now();
        }
    }
}
