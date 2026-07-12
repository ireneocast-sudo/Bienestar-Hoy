package com.vidaactiva.app.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlanSemanaResponse {
    private int numeroSemana;
    private int minutosDiariosObjetivo;
    private List<DiaPlanResponse> dias;
}
