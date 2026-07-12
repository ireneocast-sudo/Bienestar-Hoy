package com.vidaactiva.app.controller;

import com.vidaactiva.app.dto.response.EjercicioResponse;
import com.vidaactiva.app.entity.enums.CategoriaEjercicioEnum;
import com.vidaactiva.app.service.EjercicioService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ejercicios")
@RequiredArgsConstructor
@Tag(name = "Catalogo de ejercicios", description = "Consulta del catalogo completo de ejercicios")
public class EjercicioController {

    private final EjercicioService ejercicioService;

    @GetMapping
    public List<EjercicioResponse> listar(@RequestParam(required = false) CategoriaEjercicioEnum categoria) {
        return categoria == null ? ejercicioService.listarTodos() : ejercicioService.listarPorCategoria(categoria);
    }

    @GetMapping("/{id}")
    public EjercicioResponse obtener(@PathVariable Long id) {
        return ejercicioService.obtener(id);
    }
}
