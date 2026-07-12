package com.vidaactiva.app.exception;

/** Excepcion para reglas de negocio violadas (ej: email duplicado, evaluacion ya completada). */
public class BusinessException extends RuntimeException {
    public BusinessException(String message) {
        super(message);
    }
}
