package com.vidaactiva.app.config;

import com.vidaactiva.app.entity.Ejercicio;
import com.vidaactiva.app.entity.enums.CategoriaEjercicioEnum;
import com.vidaactiva.app.entity.enums.NivelEjercicio;
import com.vidaactiva.app.repository.EjercicioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Carga un catalogo inicial de ejercicios al arrancar la aplicacion (si la tabla esta vacia).
 * Sirve como semilla de datos real para poder probar el flujo completo end-to-end.
 * Pensado para crecer: agregar nuevas categorias es tan simple como anadir mas registros aqui,
 * o migrar esta carga a un endpoint de administracion en el futuro.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final EjercicioRepository ejercicioRepository;

    @Override
    public void run(String... args) {
        if (ejercicioRepository.count() > 0) {
            return;
        }

        ejercicioRepository.saveAll(List.of(
            Ejercicio.builder()
                .nombre("Respiracion diafragmatica")
                .categoria(CategoriaEjercicioEnum.SIN_EQUIPO_RESPIRACION)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Reducir el estres y activar el sistema nervioso parasimpatico")
                .musculosTrabajados("Diafragma")
                .duracionSegundos(120)
                .repeticiones(10)
                .series(1)
                .erroresFrecuentes("Respirar solo con el pecho; acelerar el ritmo")
                .consejos("Inhala en 4 segundos, exhala en 6, manten los hombros relajados")
                .contraindicaciones("Ninguna conocida")
                .beneficios("Disminuye la ansiedad y mejora la oxigenacion")
                .urlAnimacion("respiracion")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Sentarse y levantarse de la silla")
                .categoria(CategoriaEjercicioEnum.SIN_EQUIPO_SENTARSE_LEVANTARSE)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Fortalecer piernas y mejorar la funcionalidad diaria")
                .musculosTrabajados("Cuadriceps, gluteos")
                .duracionSegundos(60)
                .repeticiones(8)
                .series(2)
                .erroresFrecuentes("Impulsarse con los brazos; curvar la espalda")
                .consejos("Manten el pecho erguido y baja controladamente")
                .contraindicaciones("Dolor agudo de rodilla: reducir el rango de movimiento")
                .beneficios("Mejora la fuerza funcional para levantarse sin ayuda")
                .urlAnimacion("sentarse-levantarse")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Movilidad de tobillos y rodillas")
                .categoria(CategoriaEjercicioEnum.SIN_EQUIPO_MOVILIDAD)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Mejorar la movilidad articular de tren inferior")
                .musculosTrabajados("Tobillos, rodillas")
                .duracionSegundos(90)
                .repeticiones(10)
                .series(1)
                .erroresFrecuentes("Movimientos bruscos")
                .consejos("Realiza circulos lentos y controlados")
                .contraindicaciones("Dolor agudo: detener el ejercicio")
                .beneficios("Previene rigidez articular por sedentarismo")
                .urlAnimacion("generico")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Caminata suave en casa")
                .categoria(CategoriaEjercicioEnum.SIN_EQUIPO_CAMINATA_EN_CASA)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Activacion cardiovascular ligera")
                .musculosTrabajados("Tren inferior, core")
                .duracionSegundos(300)
                .repeticiones(1)
                .series(1)
                .erroresFrecuentes("Caminar demasiado rapido al inicio")
                .consejos("Manten un ritmo comodo, puedes acompanarlo de musica")
                .contraindicaciones("Ninguna conocida")
                .beneficios("Mejora circulacion y animo sin impacto articular")
                .urlAnimacion("caminata")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Estiramiento de espalda baja (postura del nino)")
                .categoria(CategoriaEjercicioEnum.SIN_EQUIPO_ESTIRAMIENTOS)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Aliviar tension lumbar")
                .musculosTrabajados("Espalda baja, gluteos")
                .duracionSegundos(60)
                .repeticiones(1)
                .series(2)
                .erroresFrecuentes("Forzar el rango de movimiento")
                .consejos("Respira profundo mientras mantienes la posicion")
                .contraindicaciones("Dolor lumbar agudo: consulta a un profesional")
                .beneficios("Reduce la tension acumulada por estar sentado")
                .urlAnimacion("estiramiento-espalda")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Equilibrio en un pie con apoyo")
                .categoria(CategoriaEjercicioEnum.SIN_EQUIPO_EQUILIBRIO)
                .nivelMinimo(NivelEjercicio.NIVEL_1)
                .objetivo("Mejorar estabilidad y prevenir caidas")
                .musculosTrabajados("Core, tobillos")
                .duracionSegundos(60)
                .repeticiones(3)
                .series(1)
                .erroresFrecuentes("Soltar el apoyo demasiado pronto")
                .consejos("Sujetate de una silla y suelta gradualmente")
                .contraindicaciones("Vertigo activo")
                .beneficios("Reduce el riesgo de caidas, especialmente en adultos mayores")
                .urlAnimacion("equilibrio-un-pie")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Movilidad cervical suave")
                .categoria(CategoriaEjercicioEnum.CUELLO_MOVILIDAD_CERVICAL)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Aliviar tension y mejorar rango de movimiento del cuello")
                .musculosTrabajados("Trapecio, cervicales")
                .duracionSegundos(60)
                .repeticiones(5)
                .series(1)
                .erroresFrecuentes("Movimientos rapidos o forzados")
                .consejos("Mueve el cuello lentamente en cada direccion")
                .contraindicaciones("Mareo o dolor agudo: suspender")
                .beneficios("Disminuye la rigidez cervical por uso de pantallas")
                .urlAnimacion("movilidad-cervical")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Regla 20-20-20 para los ojos")
                .categoria(CategoriaEjercicioEnum.OJOS_20_20_20)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Descansar la vista durante jornadas frente a pantallas")
                .musculosTrabajados("Musculos oculares")
                .duracionSegundos(20)
                .repeticiones(1)
                .series(1)
                .erroresFrecuentes("Olvidar hacer la pausa")
                .consejos("Cada 20 minutos, mira algo a 20 pies (6m) durante 20 segundos")
                .contraindicaciones("Ninguna conocida")
                .beneficios("Reduce la fatiga visual digital")
                .urlAnimacion("generico")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Estiramiento de munecas y manos")
                .categoria(CategoriaEjercicioEnum.MANOS_TUNEL_CARPIANO)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Prevenir el sindrome del tunel carpiano")
                .musculosTrabajados("Antebrazo, muneca")
                .duracionSegundos(60)
                .repeticiones(10)
                .series(1)
                .erroresFrecuentes("Estirar con demasiada fuerza")
                .consejos("Extiende el brazo y flexiona suavemente la muneca")
                .contraindicaciones("Dolor agudo de muneca")
                .beneficios("Alivia la tension por uso prolongado de teclado")
                .urlAnimacion("estiramiento-munecas")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Relajacion mandibular y masaje facial")
                .categoria(CategoriaEjercicioEnum.MANDIBULA_BRUXISMO)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Disminuir la tension asociada al bruxismo")
                .musculosTrabajados("Maseteros")
                .duracionSegundos(90)
                .repeticiones(1)
                .series(1)
                .erroresFrecuentes("Apretar la mandibula durante el ejercicio")
                .consejos("Masajea circularmente la zona de la mandibula y respira lento")
                .contraindicaciones("Dolor agudo articular: consultar a un odontologo")
                .beneficios("Reduce la tension muscular relacionada al estres")
                .urlAnimacion("generico")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Rutina relajante antes de dormir")
                .categoria(CategoriaEjercicioEnum.ANTES_DE_DORMIR_RELAJACION)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Preparar el cuerpo para un sueno reparador")
                .musculosTrabajados("Cuerpo completo (relajacion)")
                .duracionSegundos(300)
                .repeticiones(1)
                .series(1)
                .erroresFrecuentes("Usar pantallas durante la rutina")
                .consejos("Combina respiracion lenta con estiramientos suaves")
                .contraindicaciones("Ninguna conocida")
                .beneficios("Mejora la calidad del sueno")
                .urlAnimacion("estiramiento-espalda")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Pausa activa de oficina (2 minutos)")
                .categoria(CategoriaEjercicioEnum.DESCANSO_ACTIVO)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Romper el sedentarismo durante la jornada laboral")
                .musculosTrabajados("Cuerpo completo")
                .duracionSegundos(120)
                .repeticiones(1)
                .series(1)
                .erroresFrecuentes("Saltarse la pausa por falta de tiempo")
                .consejos("Ponte de pie, estira brazos y piernas, camina un poco")
                .contraindicaciones("Ninguna conocida")
                .beneficios("Mejora circulacion y concentracion")
                .urlAnimacion("rotacion-hombros")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Elevacion lateral de pierna con banda")
                .categoria(CategoriaEjercicioEnum.BANDAS_PIERNAS)
                .nivelMinimo(NivelEjercicio.NIVEL_2)
                .objetivo("Tonificar piernas")
                .musculosTrabajados("Abductores, gluteo medio")
                .duracionSegundos(60)
                .repeticiones(12)
                .series(2)
                .erroresFrecuentes("Inclinar el tronco en vez de elevar la pierna")
                .consejos("Manten el core activo durante todo el movimiento")
                .contraindicaciones("Dolor de cadera agudo")
                .beneficios("Tonifica y estabiliza la cadera")
                .urlAnimacion("generico")
                .requiereEquipo(true)
                .build(),

            Ejercicio.builder()
                .nombre("Curl de biceps con mancuernas ligeras")
                .categoria(CategoriaEjercicioEnum.MANCUERNAS_LIGERAS)
                .nivelMinimo(NivelEjercicio.NIVEL_2)
                .objetivo("Tonificar brazos")
                .musculosTrabajados("Biceps")
                .duracionSegundos(60)
                .repeticiones(12)
                .series(2)
                .erroresFrecuentes("Usar impulso con el cuerpo")
                .consejos("Manten el codo fijo pegado al torso")
                .contraindicaciones("Dolor agudo de codo o muneca")
                .beneficios("Aumenta fuerza funcional del tren superior")
                .urlAnimacion("generico")
                .requiereEquipo(true)
                .build(),

            Ejercicio.builder()
                .nombre("Sentadilla asistida en silla")
                .categoria(CategoriaEjercicioEnum.SILLA_ADULTO_MAYOR)
                .nivelMinimo(NivelEjercicio.NIVEL_1)
                .objetivo("Fortalecer piernas de forma segura")
                .musculosTrabajados("Cuadriceps, gluteos")
                .duracionSegundos(60)
                .repeticiones(8)
                .series(2)
                .erroresFrecuentes("Bajar demasiado rapido")
                .consejos("Usa la silla como referencia de profundidad y apoyo")
                .contraindicaciones("Dolor agudo de rodilla")
                .beneficios("Mejora fuerza y autonomia en adultos mayores")
                .urlAnimacion("sentarse-levantarse")
                .requiereEquipo(false)
                .build(),

            Ejercicio.builder()
                .nombre("Estiramiento de cuello y hombros en el escritorio")
                .categoria(CategoriaEjercicioEnum.OFICINA_SENTADO)
                .nivelMinimo(NivelEjercicio.NIVEL_0)
                .objetivo("Aliviar tension por trabajo de oficina")
                .musculosTrabajados("Trapecio, hombros, cuello")
                .duracionSegundos(60)
                .repeticiones(1)
                .series(1)
                .erroresFrecuentes("Encoger los hombros durante el estiramiento")
                .consejos("Realiza el estiramiento sentado, sin levantarte")
                .contraindicaciones("Ninguna conocida")
                .beneficios("Reduce la tension acumulada durante la jornada")
                .urlAnimacion("rotacion-hombros")
                .requiereEquipo(false)
                .build()
        ));
    }
}
