package com.vidaactiva.app.service;

import com.vidaactiva.app.dto.response.*;
import com.vidaactiva.app.entity.PlanEjercicioAsignado;
import com.vidaactiva.app.entity.PlanEntrenamiento;
import com.vidaactiva.app.entity.PlanSemana;
import com.vidaactiva.app.entity.Usuario;
import com.vidaactiva.app.exception.ResourceNotFoundException;
import com.vidaactiva.app.repository.PlanEntrenamientoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PlanService {

    private final PlanEntrenamientoRepository planEntrenamientoRepository;
    private final CurrentUserService currentUserService;

    public PlanEntrenamientoResponse obtenerPlanActivo() {
        Usuario usuario = currentUserService.getUsuarioActual();
        PlanEntrenamiento plan = planEntrenamientoRepository.findByUsuarioIdAndActivoTrue(usuario.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "El usuario todavia no tiene un plan activo. Completa primero la evaluacion inicial."));

        List<PlanSemanaResponse> semanas = plan.getSemanas().stream()
                .sorted(Comparator.comparingInt(PlanSemana::getNumeroSemana))
                .map(this::toSemanaResponse)
                .toList();

        return PlanEntrenamientoResponse.builder()
                .id(plan.getId())
                .fechaInicio(plan.getFechaInicio())
                .nivelUsuario(usuario.getNivelActual())
                .semanas(semanas)
                .build();
    }

    private PlanSemanaResponse toSemanaResponse(PlanSemana semana) {
        List<DiaPlanResponse> dias = semana.getEjerciciosAsignados().stream()
                .collect(java.util.stream.Collectors.groupingBy(PlanEjercicioAsignado::getDiaSemana))
                .entrySet().stream()
                .sorted(java.util.Map.Entry.comparingByKey())
                .map(entry -> DiaPlanResponse.builder()
                        .diaSemana(entry.getKey())
                        .ejercicios(entry.getValue().stream()
                                .sorted(Comparator.comparingInt(PlanEjercicioAsignado::getOrdenEnDia))
                                .map(pea -> toEjercicioResponse(pea))
                                .toList())
                        .build())
                .toList();

        return PlanSemanaResponse.builder()
                .numeroSemana(semana.getNumeroSemana())
                .minutosDiariosObjetivo(semana.getMinutosDiariosObjetivo())
                .dias(dias)
                .build();
    }

    private EjercicioResponse toEjercicioResponse(PlanEjercicioAsignado asignado) {
        var e = asignado.getEjercicio();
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
