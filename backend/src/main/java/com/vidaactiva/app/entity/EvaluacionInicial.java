package com.vidaactiva.app.entity;

import com.vidaactiva.app.entity.enums.NivelActividadFisica;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Cuestionario de salud y estilo de vida que el usuario completa una sola vez
 * (y puede repetir periodicamente) y que alimenta el motor de clasificacion.
 */
@Entity
@Table(name = "evaluaciones_iniciales")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EvaluacionInicial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "usuario_id", nullable = false, unique = true)
    private Usuario usuario;

    // Datos antropometricos
    private String sexo;
    private Double pesoKg;
    private Double estaturaCm;
    private Double circunferenciaCinturaCm;
    private Double circunferenciaCaderaCm;

    // Estilo de vida
    @Enumerated(EnumType.STRING)
    private NivelActividadFisica nivelActividadFisica;
    private Integer horasSentadoDia;
    private Integer horasFrenteComputador;
    private Double horasSueno;
    private boolean fuma;
    private boolean consumeAlcohol;

    // Salud
    private String enfermedades;
    private String lesiones;
    private boolean dolorEspaldaCervical;
    private boolean dolorEspaldaLumbar;
    private boolean dolorRodillas;
    private boolean dolorHombros;
    private boolean bruxismo;
    @Column(name = "nivel_estres")
    private Integer nivelEstres;    // escala 1-5
    @Column(name = "nivel_ansiedad")
    private Integer nivelAnsiedad;  // escala 1-5
    @Column(name = "calidad_sueno")
    private Integer calidadSueno;   // escala 1-5

    private LocalDateTime fechaEvaluacion;

    @PrePersist
    public void prePersist() {
        if (fechaEvaluacion == null) {
            fechaEvaluacion = LocalDateTime.now();
        }
    }
}
