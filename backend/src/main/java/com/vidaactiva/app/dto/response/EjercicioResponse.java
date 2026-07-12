package com.vidaactiva.app.dto.response;

import com.vidaactiva.app.entity.enums.CategoriaEjercicioEnum;
import com.vidaactiva.app.entity.enums.NivelEjercicio;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EjercicioResponse {
    private Long id;
    private String nombre;
    private CategoriaEjercicioEnum categoria;
    private NivelEjercicio nivelMinimo;
    private String objetivo;
    private String musculosTrabajados;
    private Integer duracionSegundos;
    private Integer repeticiones;
    private Integer series;
    private String erroresFrecuentes;
    private String consejos;
    private String contraindicaciones;
    private String beneficios;
    private String urlAnimacion;
    private boolean requiereEquipo;
}
