package com.vidaactiva.app.controller;

import com.vidaactiva.app.dto.request.RegistroDiarioRequest;
import com.vidaactiva.app.dto.response.EstadisticasResponse;
import com.vidaactiva.app.service.ProgresoService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/progreso")
@RequiredArgsConstructor
@Tag(name = "Progreso", description = "Registro diario y estadisticas de progreso")
public class ProgresoController {

    private final ProgresoService progresoService;

    @PostMapping("/registro-diario")
    public ResponseEntity<Void> registrarProgresoDelDia(@RequestBody RegistroDiarioRequest request) {
        progresoService.registrarProgresoDelDia(request);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/estadisticas")
    public EstadisticasResponse obtenerEstadisticas(@RequestParam(defaultValue = "30") int dias) {
        return progresoService.obtenerEstadisticas(dias);
    }
}
