package com.vidaactiva.app.dto.response;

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
public class EstadisticasResponse {
    private int rachaDiasConsecutivos;
    private int semillasSalud;
    private List<PuntoSerieResponse> serieMinutosEjercitados;
    private List<PuntoSerieResponse> seriePeso;
    private List<PuntoSerieResponse> serieAgua;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PuntoSerieResponse {
        private LocalDate fecha;
        private Double valor;
    }
}
