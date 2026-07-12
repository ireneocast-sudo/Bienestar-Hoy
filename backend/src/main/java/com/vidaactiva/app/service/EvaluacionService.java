package com.vidaactiva.app.service;

import com.vidaactiva.app.dto.request.EvaluacionInicialRequest;
import com.vidaactiva.app.dto.response.UsuarioResponse;
import com.vidaactiva.app.entity.EvaluacionInicial;
import com.vidaactiva.app.entity.ObjetivoUsuario;
import com.vidaactiva.app.entity.Usuario;
import com.vidaactiva.app.entity.enums.NivelUsuario;
import com.vidaactiva.app.entity.enums.TipoObjetivo;
import com.vidaactiva.app.repository.EvaluacionInicialRepository;
import com.vidaactiva.app.repository.ObjetivoUsuarioRepository;
import com.vidaactiva.app.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class EvaluacionService {

    private final EvaluacionInicialRepository evaluacionInicialRepository;
    private final ObjetivoUsuarioRepository objetivoUsuarioRepository;
    private final UsuarioRepository usuarioRepository;
    private final ClasificacionService clasificacionService;
    private final CurrentUserService currentUserService;
    private final PlanGeneratorService planGeneratorService;

    @Transactional
    public UsuarioResponse completarEvaluacion(EvaluacionInicialRequest request) {
        Usuario usuario = currentUserService.getUsuarioActual();

        EvaluacionInicial evaluacion = EvaluacionInicial.builder()
                .usuario(usuario)
                .sexo(request.getSexo())
                .pesoKg(request.getPesoKg())
                .estaturaCm(request.getEstaturaCm())
                .circunferenciaCinturaCm(request.getCircunferenciaCinturaCm())
                .circunferenciaCaderaCm(request.getCircunferenciaCaderaCm())
                .nivelActividadFisica(request.getNivelActividadFisica())
                .horasSentadoDia(request.getHorasSentadoDia())
                .horasFrenteComputador(request.getHorasFrenteComputador())
                .horasSueno(request.getHorasSueno())
                .fuma(request.isFuma())
                .consumeAlcohol(request.isConsumeAlcohol())
                .enfermedades(request.getEnfermedades())
                .lesiones(request.getLesiones())
                .dolorEspaldaCervical(request.isDolorEspaldaCervical())
                .dolorEspaldaLumbar(request.isDolorEspaldaLumbar())
                .dolorRodillas(request.isDolorRodillas())
                .dolorHombros(request.isDolorHombros())
                .bruxismo(request.isBruxismo())
                .nivelEstres(request.getNivelEstres())
                .nivelAnsiedad(request.getNivelAnsiedad())
                .calidadSueno(request.getCalidadSueno())
                .build();

        evaluacionInicialRepository.save(evaluacion);

        objetivoUsuarioRepository.deleteByUsuarioId(usuario.getId());
        int prioridad = 1;
        for (TipoObjetivo objetivo : request.getObjetivos()) {
            objetivoUsuarioRepository.save(ObjetivoUsuario.builder()
                    .usuario(usuario)
                    .objetivo(objetivo)
                    .prioridad(prioridad++)
                    .build());
        }

        NivelUsuario nivel = clasificacionService.clasificar(request);
        usuario.setNivelActual(nivel);
        usuario.setEvaluacionCompletada(true);
        usuarioRepository.save(usuario);

        // Genera automaticamente el primer plan progresivo del usuario
        planGeneratorService.generarPlanInicial(usuario);

        return UsuarioResponse.builder()
                .id(usuario.getId())
                .nombre(usuario.getNombre())
                .email(usuario.getEmail())
                .nivelActual(usuario.getNivelActual())
                .evaluacionCompletada(true)
                .rachaDiasConsecutivos(usuario.getRachaDiasConsecutivos())
                .semillasSalud(usuario.getSemillasSalud())
                .build();
    }
}
