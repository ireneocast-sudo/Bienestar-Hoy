package com.vidaactiva.app.entity;

import com.vidaactiva.app.entity.enums.CategoriaEjercicioEnum;
import com.vidaactiva.app.entity.enums.NivelEjercicio;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ejercicios")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Ejercicio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CategoriaEjercicioEnum categoria;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NivelEjercicio nivelMinimo;

    @Column(length = 500)
    private String objetivo;

    @Column(length = 300)
    private String musculosTrabajados;

    private Integer duracionSegundos;
    private Integer repeticiones;
    private Integer series;

    @Column(length = 1000)
    private String erroresFrecuentes;

    @Column(length = 1000)
    private String consejos;

    @Column(length = 1000)
    private String contraindicaciones;

    @Column(length = 1000)
    private String beneficios;

    /**
     * Identificador ("slug") de la animacion a mostrar, resuelto por el frontend contra
     * su libreria de poses de muneco de palitos (ej: "respiracion", "movilidad-cervical").
     * Se mantiene el nombre del campo por compatibilidad, pero ya no es una URL de archivo.
     */
    private String urlAnimacion;

    @Builder.Default
    private boolean requiereEquipo = false;
}
