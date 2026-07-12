package com.vidaactiva.app.repository;

import com.vidaactiva.app.entity.PlanEntrenamiento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PlanEntrenamientoRepository extends JpaRepository<PlanEntrenamiento, Long> {
    Optional<PlanEntrenamiento> findByUsuarioIdAndActivoTrue(Long usuarioId);
}
