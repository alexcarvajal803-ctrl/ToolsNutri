/**
 * Archivo: CurvaEmbarazada.js
 * Descripción: Cuantificación exacta de la gráfica de incremento de IMC Materno
 * según la Edad Gestacional (Semanas 6 a 42).
 * * Estructura de la base de datos:
 * - limiteBajoPeso: Límite superior de la zona Rosa (Bajo Peso).
 * - limiteNormal: Límite superior de la zona Verde (Normal).
 * - limiteSobrepeso: Límite superior de la zona Morada (Sobrepeso).
 * - inicioObesidad: Límite inferior de la zona Amarilla (Obesidad). Valores a partir de este punto entran aquí.
 */

const baseDatosIMC = [
    { semana: 6,  limiteBajoPeso: 18.5, limiteNormal: 24.9, limiteSobrepeso: 29.9, inicioObesidad: 30.0 },
    { semana: 7,  limiteBajoPeso: 18.5, limiteNormal: 25.0, limiteSobrepeso: 30.0, inicioObesidad: 30.1 },
    { semana: 8,  limiteBajoPeso: 18.6, limiteNormal: 25.1, limiteSobrepeso: 30.1, inicioObesidad: 30.2 },
    { semana: 9,  limiteBajoPeso: 18.7, limiteNormal: 25.1, limiteSobrepeso: 30.1, inicioObesidad: 30.2 },
    { semana: 10, limiteBajoPeso: 18.8, limiteNormal: 25.2, limiteSobrepeso: 30.1, inicioObesidad: 30.2 },
    { semana: 11, limiteBajoPeso: 18.9, limiteNormal: 25.3, limiteSobrepeso: 30.2, inicioObesidad: 30.3 },
    { semana: 12, limiteBajoPeso: 19.0, limiteNormal: 25.4, limiteSobrepeso: 30.2, inicioObesidad: 30.3 },
    { semana: 13, limiteBajoPeso: 19.1, limiteNormal: 25.5, limiteSobrepeso: 30.3, inicioObesidad: 30.4 },
    { semana: 14, limiteBajoPeso: 19.2, limiteNormal: 25.6, limiteSobrepeso: 30.4, inicioObesidad: 30.5 },
    { semana: 15, limiteBajoPeso: 19.3, limiteNormal: 25.6, limiteSobrepeso: 30.4, inicioObesidad: 30.5 },
    { semana: 16, limiteBajoPeso: 19.5, limiteNormal: 25.8, limiteSobrepeso: 30.5, inicioObesidad: 30.6 },
    { semana: 17, limiteBajoPeso: 19.6, limiteNormal: 25.9, limiteSobrepeso: 30.5, inicioObesidad: 30.6 },
    { semana: 18, limiteBajoPeso: 19.7, limiteNormal: 26.0, limiteSobrepeso: 30.6, inicioObesidad: 30.7 },
    { semana: 19, limiteBajoPeso: 19.8, limiteNormal: 26.1, limiteSobrepeso: 30.7, inicioObesidad: 30.8 },
    { semana: 20, limiteBajoPeso: 20.0, limiteNormal: 26.2, limiteSobrepeso: 30.8, inicioObesidad: 30.9 },
    { semana: 21, limiteBajoPeso: 20.2, limiteNormal: 26.3, limiteSobrepeso: 30.9, inicioObesidad: 31.0 },
    { semana: 22, limiteBajoPeso: 20.4, limiteNormal: 26.4, limiteSobrepeso: 31.0, inicioObesidad: 31.1 },
    { semana: 23, limiteBajoPeso: 20.6, limiteNormal: 26.5, limiteSobrepeso: 31.1, inicioObesidad: 31.2 },
    { semana: 24, limiteBajoPeso: 20.8, limiteNormal: 26.6, limiteSobrepeso: 31.2, inicioObesidad: 31.3 },
    { semana: 25, limiteBajoPeso: 21.0, limiteNormal: 26.8, limiteSobrepeso: 31.2, inicioObesidad: 31.3 },
    { semana: 26, limiteBajoPeso: 21.2, limiteNormal: 27.0, limiteSobrepeso: 31.3, inicioObesidad: 31.4 },
    { semana: 27, limiteBajoPeso: 21.4, limiteNormal: 27.0, limiteSobrepeso: 31.4, inicioObesidad: 31.5 },
    { semana: 28, limiteBajoPeso: 21.6, limiteNormal: 27.1, limiteSobrepeso: 31.5, inicioObesidad: 31.6 },
    { semana: 29, limiteBajoPeso: 21.8, limiteNormal: 27.2, limiteSobrepeso: 31.6, inicioObesidad: 31.7 },
    { semana: 30, limiteBajoPeso: 22.0, limiteNormal: 27.3, limiteSobrepeso: 31.7, inicioObesidad: 31.8 },
    { semana: 31, limiteBajoPeso: 22.3, limiteNormal: 27.4, limiteSobrepeso: 31.8, inicioObesidad: 31.9 },
    { semana: 32, limiteBajoPeso: 22.4, limiteNormal: 27.5, limiteSobrepeso: 31.9, inicioObesidad: 32.0 },
    { semana: 33, limiteBajoPeso: 22.5, limiteNormal: 27.6, limiteSobrepeso: 32.0, inicioObesidad: 32.1 },
    { semana: 34, limiteBajoPeso: 22.6, limiteNormal: 27.7, limiteSobrepeso: 32.1, inicioObesidad: 32.2 },
    { semana: 35, limiteBajoPeso: 22.6, limiteNormal: 27.8, limiteSobrepeso: 32.2, inicioObesidad: 32.3 },
    { semana: 36, limiteBajoPeso: 22.7, limiteNormal: 27.9, limiteSobrepeso: 32.3, inicioObesidad: 32.4 },
    { semana: 37, limiteBajoPeso: 22.8, limiteNormal: 28.0, limiteSobrepeso: 32.4, inicioObesidad: 32.5 },
    { semana: 38, limiteBajoPeso: 22.9, limiteNormal: 28.1, limiteSobrepeso: 32.5, inicioObesidad: 32.6 },
    { semana: 39, limiteBajoPeso: 23.0, limiteNormal: 28.2, limiteSobrepeso: 32.6, inicioObesidad: 32.7 },
    { semana: 40, limiteBajoPeso: 23.1, limiteNormal: 28.3, limiteSobrepeso: 32.7, inicioObesidad: 32.8 },
    { semana: 41, limiteBajoPeso: 23.2, limiteNormal: 28.4, limiteSobrepeso: 32.8, inicioObesidad: 32.9 },
    { semana: 42, limiteBajoPeso: 23.3, limiteNormal: 28.5, limiteSobrepeso: 33.0, inicioObesidad: 33.1 }
];

// Función de utilidad sugerida para tu calculadora
// Retorna el diagnóstico basado en los datos extraídos
function obtenerDiagnosticoIMC(semanaConsulta, imcCalculado) {
    const datosSemana = baseDatosIMC.find(d => d.semana === semanaConsulta);
    
    if (!datosSemana) {
        return "Semana fuera de rango";
    }

    if (imcCalculado <= datosSemana.limiteBajoPeso) {
        return "Bajo Peso (Rojo)";
    } else if (imcCalculado <= datosSemana.limiteNormal) {
        return "Normal (Verde)";
    } else if (imcCalculado <= datosSemana.limiteSobrepeso) {
        return "Sobrepeso (Morado)";
    } else {
        return "Obesidad (Amarillo)";
    }
}

// Exportación para módulos (Opcional, si usas import/export en JS)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { baseDatosIMC, obtenerDiagnosticoIMC };
}
