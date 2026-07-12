package com.vidaactiva.app.repository;

import com.vidaactiva.app.entity.EvaluacionInicial;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EvaluacionInicialRepository extends JpaRepository<EvaluacionInicial, Long> {
    Optional<EvaluacionInicial> findByUsuarioId(Long usuarioId);
}
