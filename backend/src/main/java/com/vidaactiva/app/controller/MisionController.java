package com.vidaactiva.app.controller;

import com.vidaactiva.app.dto.response.MisionDiariaResponse;
import com.vidaactiva.app.service.MisionService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/misiones")
@RequiredArgsConstructor
@Tag(name = "Bienestar diario", description = "Misiones diarias y semillas de salud (gamificacion)")
public class MisionController {

    private final MisionService misionService;

    @GetMapping("/hoy")
    public List<MisionDiariaResponse> obtenerMisionesDeHoy() {
        return misionService.obtenerOGenerarMisionesDeHoy();
    }

    @PatchMapping("/{id}/completar")
    public MisionDiariaResponse completarMision(@PathVariable Long id) {
        return misionService.completarMision(id);
    }
}
