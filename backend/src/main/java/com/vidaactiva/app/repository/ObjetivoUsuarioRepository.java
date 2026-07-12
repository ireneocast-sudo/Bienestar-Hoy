package com.vidaactiva.app.repository;

import com.vidaactiva.app.entity.ObjetivoUsuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ObjetivoUsuarioRepository extends JpaRepository<ObjetivoUsuario, Long> {
    List<ObjetivoUsuario> findByUsuarioId(Long usuarioId);
    void deleteByUsuarioId(Long usuarioId);
}
