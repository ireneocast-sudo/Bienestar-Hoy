package com.vidaactiva.app.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class RegistroRequest {
    @NotBlank
    private String nombre;

    @NotBlank @Email
    private String email;

    @NotBlank @Size(min = 8, message = "La contrasena debe tener minimo 8 caracteres")
    private String password;

    private LocalDate fechaNacimiento;
}
