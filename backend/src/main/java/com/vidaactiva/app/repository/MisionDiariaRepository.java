package com.vidaactiva.app.repository;

import com.vidaactiva.app.entity.MisionDiaria;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface MisionDiariaRepository extends JpaRepository<MisionDiaria, Long> {
    List<MisionDiaria> findByUsuarioIdAndFecha(Long usuarioId, LocalDate fecha);
}
