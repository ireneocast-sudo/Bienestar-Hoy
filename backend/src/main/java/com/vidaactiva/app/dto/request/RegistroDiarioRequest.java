package com.vidaactiva.app.dto.request;

import lombok.Data;

@Data
public class RegistroDiarioRequest {
    private Integer minutosEjercitados;
    private Integer vasosAgua;
    private Integer minutosSentado;
    private Integer minutosActivo;
    private Double pesoKg;
    private Double circunferenciaCinturaCm;
    private Double circunferenciaCaderaCm;
}
