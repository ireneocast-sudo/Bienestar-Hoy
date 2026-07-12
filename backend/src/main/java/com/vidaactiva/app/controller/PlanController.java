package com.vidaactiva.app.controller;

import com.vidaactiva.app.dto.response.PlanEntrenamientoResponse;
import com.vidaactiva.app.service.PlanService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/plan")
@RequiredArgsConstructor
@Tag(name = "Plan de entrenamiento", description = "Plan progresivo generado automaticamente")
public class PlanController {

    private final PlanService planService;

    @GetMapping("/activo")
    public PlanEntrenamientoResponse obtenerPlanActivo() {
        return planService.obtenerPlanActivo();
    }
}
