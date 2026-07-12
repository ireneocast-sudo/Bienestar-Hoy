package com.vidaactiva.app.service;

import com.vidaactiva.app.dto.request.RegistroDiarioRequest;
import com.vidaactiva.app.dto.response.EstadisticasResponse;
import com.vidaactiva.app.entity.RegistroDiario;
import com.vidaactiva.app.entity.Usuario;
import com.vidaactiva.app.repository.RegistroDiarioRepository;
import com.vidaactiva.app.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProgresoService {

    private final RegistroDiarioRepository registroDiarioRepository;
    private final UsuarioRepository usuarioRepository;
    private final CurrentUserService currentUserService;

    @Transactional
    public void registrarProgresoDelDia(RegistroDiarioRequest request) {
        Usuario usuario = currentUserService.getUsuarioActual();
        LocalDate hoy = LocalDate.now();

        RegistroDiario registro = registroDiarioRepository.findByUsuarioIdAndFecha(usuario.getId(), hoy)
                .orElse(RegistroDiario.builder().usuario(usuario).fecha(hoy).build());

        boolean esPrimerRegistroDelDia = registro.getId() == null;

        if (request.getMinutosEjercitados() != null) {
            registro.setMinutosEjercitados(registro.getMinutosEjercitados() + request.getMinutosEjercitados());
        }
        if (request.getVasosAgua() != null) {
            registro.setVasosAgua(registro.getVasosAgua() + request.getVasosAgua());
        }
        if (request.getMinutosSentado() != null) registro.setMinutosSentado(request.getMinutosSentado());
        if (request.getMinutosActivo() != null) registro.setMinutosActivo(request.getMinutosActivo());
        if (request.getPesoKg() != null) registro.setPesoKg(request.getPesoKg());
        if (request.getCircunferenciaCinturaCm() != null) registro.setCircunferenciaCinturaCm(request.getCircunferenciaCinturaCm());
        if (request.getCircunferenciaCaderaCm() != null) registro.setCircunferenciaCaderaCm(request.getCircunferenciaCaderaCm());

        registroDiarioRepository.save(registro);

        if (esPrimerRegistroDelDia && registro.getMinutosEjercitados() > 0) {
            usuario.setRachaDiasConsecutivos(usuario.getRachaDiasConsecutivos() + 1);
            usuarioRepository.save(usuario);
        }
    }

    public EstadisticasResponse obtenerEstadisticas(int diasHaciaAtras) {
        Usuario usuario = currentUserService.getUsuarioActual();
        LocalDate hasta = LocalDate.now();
        LocalDate desde = hasta.minusDays(diasHaciaAtras);

        List<RegistroDiario> registros = registroDiarioRepository
                .findByUsuarioIdAndFechaBetweenOrderByFechaAsc(usuario.getId(), desde, hasta);

        List<EstadisticasResponse.PuntoSerieResponse> minutos = registros.stream()
                .map(r -> EstadisticasResponse.PuntoSerieResponse.builder()
                        .fecha(r.getFecha()).valor((double) r.getMinutosEjercitados()).build())
                .toList();

        List<EstadisticasResponse.PuntoSerieResponse> peso = registros.stream()
                .filter(r -> r.getPesoKg() != null)
                .map(r -> EstadisticasResponse.PuntoSerieResponse.builder()
                        .fecha(r.getFecha()).valor(r.getPesoKg()).build())
                .toList();

        List<EstadisticasResponse.PuntoSerieResponse> agua = registros.stream()
                .map(r -> EstadisticasResponse.PuntoSerieResponse.builder()
                        .fecha(r.getFecha()).valor((double) r.getVasosAgua()).build())
                .toList();

        return EstadisticasResponse.builder()
                .rachaDiasConsecutivos(usuario.getRachaDiasConsecutivos())
                .semillasSalud(usuario.getSemillasSalud())
                .serieMinutosEjercitados(minutos)
                .seriePeso(peso)
                .serieAgua(agua)
                .build();
    }
}
