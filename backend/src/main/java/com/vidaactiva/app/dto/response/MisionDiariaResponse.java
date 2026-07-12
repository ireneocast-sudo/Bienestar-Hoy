package com.vidaactiva.app.dto.response;

import com.vidaactiva.app.entity.enums.EstadoMision;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MisionDiariaResponse {
    private Long id;
    private String titulo;
    private String icono;
    private String descripcion;
    private EstadoMision estado;
    private int semillasOtorgadas;
}
