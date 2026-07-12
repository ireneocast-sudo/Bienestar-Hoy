package com.vidaactiva.app.service;

import com.vidaactiva.app.dto.response.EjercicioResponse;
import com.vidaactiva.app.entity.Ejercicio;
import com.vidaactiva.app.entity.enums.CategoriaEjercicioEnum;
import com.vidaactiva.app.exception.ResourceNotFoundException;
import com.vidaactiva.app.repository.EjercicioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EjercicioService {

    private final EjercicioRepository ejercicioRepository;

    public List<EjercicioResponse> listarTodos() {
        return ejercicioRepository.findAll().stream().map(this::toResponse).toList();
    }

    public List<EjercicioResponse> listarPorCategoria(CategoriaEjercicioEnum categoria) {
        return ejercicioRepository.findByCategoria(categoria).stream().map(this::toResponse).toList();
    }

    public EjercicioResponse obtener(Long id) {
        Ejercicio ejercicio = ejercicioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ejercicio no encontrado: " + id));
        return toResponse(ejercicio);
    }

    private EjercicioResponse toResponse(Ejercicio e) {
        return EjercicioResponse.builder()
                .id(e.getId())
                .nombre(e.getNombre())
                .categoria(e.getCategoria())
                .nivelMinimo(e.getNivelMinimo())
                .objetivo(e.getObjetivo())
                .musculosTrabajados(e.getMusculosTrabajados())
                .duracionSegundos(e.getDuracionSegundos())
                .repeticiones(e.getRepeticiones())
                .series(e.getSeries())
                .erroresFrecuentes(e.getErroresFrecuentes())
                .consejos(e.getConsejos())
                .contraindicaciones(e.getContraindicaciones())
                .beneficios(e.getBeneficios())
                .urlAnimacion(e.getUrlAnimacion())
                .requiereEquipo(e.isRequiereEquipo())
                .build();
    }
}
