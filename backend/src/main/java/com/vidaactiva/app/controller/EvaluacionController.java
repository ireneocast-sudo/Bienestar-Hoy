package com.vidaactiva.app.controller;

import com.vidaactiva.app.dto.request.EvaluacionInicialRequest;
import com.vidaactiva.app.dto.response.UsuarioResponse;
import com.vidaactiva.app.service.EvaluacionService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/evaluacion")
@RequiredArgsConstructor
@Tag(name = "Evaluacion inicial", description = "Cuestionario de salud y clasificacion automatica del usuario")
public class EvaluacionController {

    private final EvaluacionService evaluacionService;

    @PostMapping
    public ResponseEntity<UsuarioResponse> completarEvaluacion(@Valid @RequestBody EvaluacionInicialRequest request) {
        return ResponseEntity.ok(evaluacionService.completarEvaluacion(request));
    }
}
