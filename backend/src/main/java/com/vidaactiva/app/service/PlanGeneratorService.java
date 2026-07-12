package com.vidaactiva.app.service;

import com.vidaactiva.app.dto.response.*;
import com.vidaactiva.app.entity.*;
import com.vidaactiva.app.entity.enums.NivelEjercicio;
import com.vidaactiva.app.entity.enums.NivelUsuario;
import com.vidaactiva.app.exception.ResourceNotFoundException;
import com.vidaactiva.app.repository.EjercicioRepository;
import com.vidaactiva.app.repository.PlanEntrenamientoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Genera el plan de entrenamiento progresivo de 4 semanas al terminar la evaluacion,
 * siguiendo la regla de oro de la app: "nunca aumentar demasiado rapido".
 *
 * La progresion de minutos diarios depende del nivel de partida del usuario, y los
 * ejercicios asignados cada dia se filtran para no superar el nivel del usuario
 * (nunca se le muestra algo mas exigente de lo que puede manejar con seguridad).
 */
@Service
@RequiredArgsConstructor
public class PlanGeneratorService {

    private final EjercicioRepository ejercicioRepository;
    private final PlanEntrenamientoRepository planEntrenamientoRepository;

    private static final int DIAS_ACTIVOS_POR_SEMANA = 5; // lunes a viernes, con descanso el fin de semana

    @Transactional
    public PlanEntrenamiento generarPlanInicial(Usuario usuario) {
        // Si ya tenia un plan activo, se desactiva (permite re-generar tras una nueva evaluacion)
        planEntrenamientoRepository.findByUsuarioIdAndActivoTrue(usuario.getId())
                .ifPresent(p -> { p.setActivo(false); planEntrenamientoRepository.save(p); });

        NivelEjercicio nivelMax = nivelEjercicioPermitido(usuario.getNivelActual());
        List<Ejercicio> catalogoDisponible = ejercicioRepository.findAll().stream()
                .filter(e -> ordinal(e.getNivelMinimo()) <= ordinal(nivelMax))
                .collect(Collectors.toList());

        if (catalogoDisponible.isEmpty()) {
            throw new ResourceNotFoundException("No hay ejercicios disponibles en el catalogo para este nivel");
        }

        PlanEntrenamiento plan = PlanEntrenamiento.builder()
                .usuario(usuario)
                .fechaInicio(LocalDate.now())
                .activo(true)
                .build();

        int[] minutosPorSemana = progresionMinutos(usuario.getNivelActual());

        for (int numeroSemana = 1; numeroSemana <= minutosPorSemana.length; numeroSemana++) {
            PlanSemana semana = PlanSemana.builder()
                    .plan(plan)
                    .numeroSemana(numeroSemana)
                    .minutosDiariosObjetivo(minutosPorSemana[numeroSemana - 1])
                    .build();

            for (int dia = 1; dia <= DIAS_ACTIVOS_POR_SEMANA; dia++) {
                List<Ejercicio> ejerciciosDelDia = seleccionarEjerciciosParaElDia(catalogoDisponible, dia);
                int orden = 1;
                for (Ejercicio ejercicio : ejerciciosDelDia) {
                    semana.getEjerciciosAsignados().add(PlanEjercicioAsignado.builder()
                            .semana(semana)
                            .ejercicio(ejercicio)
                            .diaSemana(dia)
                            .ordenEnDia(orden++)
                            .build());
                }
            }
            plan.getSemanas().add(semana);
        }

        return planEntrenamientoRepository.save(plan);
    }

    /** Traduce el nivel del usuario al progreso de minutos diarios sugerido, semana a semana. */
    private int[] progresionMinutos(NivelUsuario nivel) {
        return switch (nivel) {
            case NIVEL_0_NUNCA_HA_ENTRENADO -> new int[]{5, 8, 10, 12};
            case NIVEL_1_MUY_SEDENTARIO -> new int[]{5, 8, 12, 15};
            case NIVEL_2_PRINCIPIANTE -> new int[]{10, 15, 20, 20};
            case NIVEL_3_INTERMEDIO -> new int[]{15, 20, 25, 30};
        };
    }

    private NivelEjercicio nivelEjercicioPermitido(NivelUsuario nivelUsuario) {
        return switch (nivelUsuario) {
            case NIVEL_0_NUNCA_HA_ENTRENADO -> NivelEjercicio.NIVEL_0;
            case NIVEL_1_MUY_SEDENTARIO -> NivelEjercicio.NIVEL_1;
            case NIVEL_2_PRINCIPIANTE -> NivelEjercicio.NIVEL_2;
            case NIVEL_3_INTERMEDIO -> NivelEjercicio.NIVEL_3;
        };
    }

    private int ordinal(NivelEjercicio nivel) {
        return nivel.ordinal();
    }

    /** Selecciona una pequena rutina variada (3-4 ejercicios) rotando el catalogo disponible. */
    private List<Ejercicio> seleccionarEjerciciosParaElDia(List<Ejercicio> catalogo, int dia) {
        int cantidad = Math.min(4, catalogo.size());
        List<Ejercicio> rotado = new ArrayList<>(catalogo);
        Collections.rotate(rotado, -((dia - 1) * cantidad));
        return rotado.subList(0, cantidad);
    }
}
