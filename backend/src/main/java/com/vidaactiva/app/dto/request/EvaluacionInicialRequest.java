package com.vidaactiva.app.dto.request;

import com.vidaactiva.app.entity.enums.NivelActividadFisica;
import com.vidaactiva.app.entity.enums.TipoObjetivo;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.util.List;

@Data
public class EvaluacionInicialRequest {

    @NotBlank
    private String sexo;

    @NotNull @Positive
    private Double pesoKg;

    @NotNull @Positive
    private Double estaturaCm;

    private Double circunferenciaCinturaCm;
    private Double circunferenciaCaderaCm;

    @NotNull
    private NivelActividadFisica nivelActividadFisica;

    @NotNull @Min(0) @Max(24)
    private Integer horasSentadoDia;

    @Min(0) @Max(24)
    private Integer horasFrenteComputador;

    @NotNull @Min(0) @Max(24)
    private Double horasSueno;

    private boolean fuma;
    private boolean consumeAlcohol;

    private String enfermedades;
    private String lesiones;
    private boolean dolorEspaldaCervical;
    private boolean dolorEspaldaLumbar;
    private boolean dolorRodillas;
    private boolean dolorHombros;
    private boolean bruxismo;

    @Min(1) @Max(5)
    private Integer nivelEstres;
    @Min(1) @Max(5)
    private Integer nivelAnsiedad;
    @Min(1) @Max(5)
    private Integer calidadSueno;

    @NotEmpty
    private List<TipoObjetivo> objetivos;
}
