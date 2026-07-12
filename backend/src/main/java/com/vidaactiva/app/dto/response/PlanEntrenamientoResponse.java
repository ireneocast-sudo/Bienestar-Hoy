package com.vidaactiva.app.dto.response;

import com.vidaactiva.app.entity.enums.NivelUsuario;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlanEntrenamientoResponse {
    private Long id;
    private LocalDate fechaInicio;
    private NivelUsuario nivelUsuario;
    private List<PlanSemanaResponse> semanas;
}
