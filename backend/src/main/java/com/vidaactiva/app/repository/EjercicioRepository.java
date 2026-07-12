package com.vidaactiva.app.repository;

import com.vidaactiva.app.entity.Ejercicio;
import com.vidaactiva.app.entity.enums.CategoriaEjercicioEnum;
import com.vidaactiva.app.entity.enums.NivelEjercicio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EjercicioRepository extends JpaRepository<Ejercicio, Long> {
    List<Ejercicio> findByCategoria(CategoriaEjercicioEnum categoria);
    List<Ejercicio> findByNivelMinimo(NivelEjercicio nivel);
}
