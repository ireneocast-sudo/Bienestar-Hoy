package com.vidaactiva.app.service;

import com.vidaactiva.app.dto.request.EvaluacionInicialRequest;
import com.vidaactiva.app.entity.enums.NivelActividadFisica;
import com.vidaactiva.app.entity.enums.NivelUsuario;
import org.springframework.stereotype.Service;

/**
 * Motor de clasificacion: convierte las respuestas de la evaluacion inicial en un
 * NivelUsuario de partida. La logica es deliberadamente conservadora: ante la duda,
 * clasifica al usuario en un nivel mas bajo para evitar lesiones o desmotivacion
 * por sobre-exigencia (principio "nunca aumentar demasiado rapido").
 */
@Service
public class ClasificacionService {

    public NivelUsuario clasificar(EvaluacionInicialRequest eval) {
        int puntaje = 0;

        // Actividad fisica actual
        puntaje += switch (eval.getNivelActividadFisica()) {
            case NULA -> 0;
            case BAJA -> 2;
            case MODERADA -> 4;
            case ALTA -> 6;
        };

        // Sedentarismo (a mayor tiempo sentado, menor puntaje)
        if (eval.getHorasSentadoDia() != null) {
            if (eval.getHorasSentadoDia() >= 9) puntaje -= 2;
            else if (eval.getHorasSentadoDia() >= 6) puntaje -= 1;
        }

        // Dolores / lesiones bajan el nivel de partida por seguridad
        int senalesDolor = 0;
        if (eval.isDolorEspaldaCervical()) senalesDolor++;
        if (eval.isDolorEspaldaLumbar()) senalesDolor++;
        if (eval.isDolorRodillas()) senalesDolor++;
        if (eval.isDolorHombros()) senalesDolor++;
        puntaje -= senalesDolor;

        // Edad avanzada / condicion de salud reportada reduce el nivel de partida
        if (eval.getEnfermedades() != null && !eval.getEnfermedades().isBlank()) {
            puntaje -= 1;
        }

        if (puntaje <= 0 && eval.getNivelActividadFisica() == NivelActividadFisica.NULA) {
            return NivelUsuario.NIVEL_0_NUNCA_HA_ENTRENADO;
        } else if (puntaje <= 1) {
            return NivelUsuario.NIVEL_1_MUY_SEDENTARIO;
        } else if (puntaje <= 4) {
            return NivelUsuario.NIVEL_2_PRINCIPIANTE;
        } else {
            return NivelUsuario.NIVEL_3_INTERMEDIO;
        }
    }
}
