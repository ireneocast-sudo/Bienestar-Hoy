package com.vidaactiva.app.dto.response;

import com.vidaactiva.app.entity.enums.NivelUsuario;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UsuarioResponse {
    private Long id;
    private String nombre;
    private String email;
    private NivelUsuario nivelActual;
    private boolean evaluacionCompletada;
    private int rachaDiasConsecutivos;
    private int semillasSalud;
}
