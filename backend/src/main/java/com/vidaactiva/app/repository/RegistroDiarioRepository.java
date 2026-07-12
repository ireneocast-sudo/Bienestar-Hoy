package com.vidaactiva.app.repository;

import com.vidaactiva.app.entity.RegistroDiario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface RegistroDiarioRepository extends JpaRepository<RegistroDiario, Long> {
    Optional<RegistroDiario> findByUsuarioIdAndFecha(Long usuarioId, LocalDate fecha);
    List<RegistroDiario> findByUsuarioIdAndFechaBetweenOrderByFechaAsc(Long usuarioId, LocalDate desde, LocalDate hasta);
}
