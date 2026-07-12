package com.vidaactiva.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Punto de entrada de la aplicacion Vida Activa.
 *
 * Vida Activa es una plataforma pensada para personas sedentarias que quieren
 * empezar a moverse sin intimidacion: evalua al usuario, lo clasifica en un
 * nivel de partida y le genera un plan progresivo, con acompanamiento diario
 * mediante habitos y "misiones" de bienestar.
 */
@SpringBootApplication
public class VidaActivaApplication {
    public static void main(String[] args) {
        SpringApplication.run(VidaActivaApplication.class, args);
    }
}
