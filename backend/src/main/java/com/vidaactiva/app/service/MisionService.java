package com.vidaactiva.app.service;

import com.vidaactiva.app.dto.response.MisionDiariaResponse;
import com.vidaactiva.app.entity.MisionDiaria;
import com.vidaactiva.app.entity.Usuario;
import com.vidaactiva.app.entity.enums.EstadoMision;
import com.vidaactiva.app.exception.BusinessException;
import com.vidaactiva.app.exception.ResourceNotFoundException;
import com.vidaactiva.app.repository.MisionDiariaRepository;
import com.vidaactiva.app.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

/**
 * Gestiona las misiones diarias de "Bienestar Diario" y las "Semillas de salud"
 * que hacen crecer el arbol virtual del usuario. Sin competencia entre usuarios:
 * solo superacion personal.
 */
@Service
@RequiredArgsConstructor
public class MisionService {

    private final MisionDiariaRepository misionDiariaRepository;
    private final UsuarioRepository usuarioRepository;
    private final CurrentUserService currentUserService;

    private static final List<String[]> PLANTILLA_MISIONES = List.of(
            new String[]{"Beber 8 vasos de agua", "\uD83D\uDCA7", "Mantente hidratado durante el dia"},
            new String[]{"Caminar 10 minutos", "\uD83D\uDEB6", "Una caminata corta activa tu circulacion"},
            new String[]{"Estirar 5 minutos", "\uD83E\uDDD8", "Libera tension acumulada"},
            new String[]{"Descansar la vista", "\uD83D\uDC40", "Aplica la regla 20-20-20"},
            new String[]{"Relajarte antes de dormir", "\uD83D\uDE34", "Una rutina suave mejora tu descanso"},
            new String[]{"Anotar algo positivo de hoy", "\uD83D\uDE0A", "Refuerza tu bienestar emocional"}
    );

    @Transactional
    public List<MisionDiariaResponse> obtenerOGenerarMisionesDeHoy() {
        Usuario usuario = currentUserService.getUsuarioActual();
        LocalDate hoy = LocalDate.now();

        List<MisionDiaria> misiones = misionDiariaRepository.findByUsuarioIdAndFecha(usuario.getId(), hoy);

        if (misiones.isEmpty()) {
            misiones = PLANTILLA_MISIONES.stream()
                    .map(m -> misionDiariaRepository.save(MisionDiaria.builder()
                            .usuario(usuario)
                            .fecha(hoy)
                            .titulo(m[0])
                            .icono(m[1])
                            .descripcion(m[2])
                            .estado(EstadoMision.PENDIENTE)
                            .semillasOtorgadas(2)
                            .build()))
                    .toList();
        }

        return misiones.stream().map(this::toResponse).toList();
    }

    @Transactional
    public MisionDiariaResponse completarMision(Long misionId) {
        Usuario usuario = currentUserService.getUsuarioActual();
        MisionDiaria mision = misionDiariaRepository.findById(misionId)
                .orElseThrow(() -> new ResourceNotFoundException("Mision no encontrada"));

        if (!mision.getUsuario().getId().equals(usuario.getId())) {
            throw new BusinessException("Esta mision no pertenece al usuario autenticado");
        }
        if (mision.getEstado() == EstadoMision.COMPLETADA) {
            return toResponse(mision);
        }

        mision.setEstado(EstadoMision.COMPLETADA);
        misionDiariaRepository.save(mision);

        usuario.setSemillasSalud(usuario.getSemillasSalud() + mision.getSemillasOtorgadas());
        usuarioRepository.save(usuario);

        return toResponse(mision);
    }

    private MisionDiariaResponse toResponse(MisionDiaria m) {
        return MisionDiariaResponse.builder()
                .id(m.getId())
                .titulo(m.getTitulo())
                .icono(m.getIcono())
                .descripcion(m.getDescripcion())
                .estado(m.getEstado())
                .semillasOtorgadas(m.getSemillasOtorgadas())
                .build();
    }
}
