/* const env = require('../config/env');

const generateLlmExplanation = async (violations) => {
  const defaultFallback = 'El análisis interactivo por IA no está disponible en este momento. Los resultados técnicos de axe-core ya están a su disposición.';
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15 Segundos de contingencia estricta

    const response = await fetch(`${env.ollamaUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: env.llmModel,
        prompt: `Como experto en WCAG, resume los siguientes problemas en español claro para un cliente: ${JSON.stringify(violations)}`,
        stream: false
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);
    if (!response.ok) return defaultFallback;

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.warn('[OLLAMA FALLBACK] Fallo de conexión o timeout. Utilizando contingencia sin modelo.');
    return defaultFallback;
  }
};

module.exports = { generateLlmExplanation }; */

/* const env = require('../config/env');

const generateLlmExplanation = async (violations) => {
  const defaultFallback = 'El análisis interactivo por IA no está disponible en este momento. Los resultados técnicos están en el cuerpo del informe.';
  
  try {
    const controller = new AbortController();
    // Ampliamos el timeout para permitir la inferencia local en CPU
    const timeout = setTimeout(() => controller.abort(), 60000);

    console.log(`[OLLAMA SERVICE] Conectando a ${env.ollamaUrl}/api/generate...`);

    const response = await fetch(`${env.ollamaUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: env.llmModel,
        prompt: `Como experto en accesibilidad WCAG, explica de forma simple y accesible estos errores: ${JSON.stringify(violations)}`,
        stream: false
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!response.ok) {
      console.error(`[OLLAMA ERROR] Respuesta del servidor: ${response.status}`);
      return defaultFallback;
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.warn(`[OLLAMA FALLBACK] Error detectado: ${error.name} - ${error.message}`);
    return defaultFallback;
  }
};

module.exports = { generateLlmExplanation }; */

/* const env = require('../config/env'); */

/**
 * Genera una explicación simplificada utilizando el modelo local.
 * Aplica optimización de payload para evitar timeouts en CPU.
 */
// const generateLlmExplanation = async (violations) => {
//   const defaultFallback = 'El análisis interactivo por IA no está disponible en este momento. Los resultados técnicos se encuentran detallados abajo.';
  
//   try {
//     // 1. OPTIMIZACIÓN: Extraemos solo lo esencial (Nombre, Impacto y Descripción)
//     // Esto reduce drásticamente el tiempo de procesamiento de la IA.
//     const simplifiedViolations = (violations || []).map(v => ({
//       regla: v.id,
//       impacto: v.impact,
//       descripcion: v.description
//     }));

//     // Si no hay errores, devolvemos un mensaje de éxito sin llamar a la IA
//     if (simplifiedViolations.length === 0) {
//       return '¡Felicidades! No se detectaron errores de accesibilidad automáticos en este análisis.';
//     }

//     const controller = new AbortController();
//     // Aumentamos el margen a 90 segundos como medida de seguridad adicional
//     const timeout = setTimeout(() => controller.abort(), 90000);

//     console.log(`[OLLAMA SERVICE] Enviando prompt optimizado (${simplifiedViolations.length} hallazgos)...`);

//     const response = await fetch(`${env.ollamaUrl}/api/generate`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         model: env.llmModel,
//         prompt: `Actúa como especialista en accesibilidad web WCAG. Explica de forma breve, clara y en español para un cliente no técnico los siguientes errores: ${JSON.stringify(simplifiedViolations)}`,
//         stream: false
//       }),
//       signal: controller.signal
//     });

//     clearTimeout(timeout);

//     if (!response.ok) {
//       console.error(`[OLLAMA ERROR] Estado HTTP: ${response.status}`);
//       return defaultFallback;
//     }

//     const data = await response.json();
//     console.log(`[OLLAMA SUCCESS] Respuesta generada exitosamente.`);
//     return data.response;

//   } catch (error) {
//     if (error.name === 'AbortError') {
//       console.warn('[OLLAMA TIMEOUT] La IA demoró demasiado. Se activó la contingencia.');
//     } else {
//       console.error(`[OLLAMA FAIL] ${error.message}`);
//     }
//     return defaultFallback;
//   }
// };

// module.exports = { generateLlmExplanation };


// const generateLlmExplanation = async (violations) => {
//   try {
//     // Resumimos los hallazgos para que el prompt sea ligero y rápido
//     const summary = violations.slice(0, 5).map(v => ({
//       regla: v.id,
//       problema: v.description,
//       impacto: v.impact
//     }));

//     const controller = new AbortController();
//     const timeout = setTimeout(() => controller.abort(), 40000); // Margen de 40s para el proceso local

//     const response = await fetch(`${process.env.OLLAMA_URL}/api/generate`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         model: process.env.LLM_MODEL,
//         prompt: `Como experto en accesibilidad, explica en español (máx. 3 oraciones) por qué estos hallazgos son un problema para el usuario: ${JSON.stringify(summary)}`,
//         stream: false
//       }),
//       signal: controller.signal
//     });

//     clearTimeout(timeout);
//     if (!response.ok) throw new Error('Ollama no disponible');
    
//     const data = await response.json();
//     return data.response;
//   } catch (error) {
//     return "Nota: El análisis automatizado está disponible, pero la explicación asistida por IA no se completó a tiempo. Consulte los detalles técnicos adjuntos.";
//   }
// };

// const env = require('../config/env');

// async function generateLlmExplanation(violations) {
//   const defaultFallback =
//     'Nota: El análisis automatizado está disponible, pero la explicación asistida por IA no se completó a tiempo. Consulte los detalles técnicos adjuntos.';

//   if (!violations || violations.length === 0) {
//     return '¡Felicidades! No se detectaron errores de accesibilidad automáticos en este análisis.';
//   }

//   let timeoutId;

//   try {
//     console.log('[OLLAMA SERVICE] Conectando con IA local para procesar hallazgos de accesibilidad...');

//     // Resumimos los primeros 5 hallazgos para acelerar la respuesta del modelo local
//     const summary = violations.slice(0, 5).map(function (v) {
//       return {
//         regla: v.id,
//         problema: v.description,
//         impacto: v.impact,
//       };
//     });

//     const promptText =
//       'Como experto en accesibilidad WCAG, explica en español claro (máximo 3 oraciones) por qué estos hallazgos afectan al usuario: ' +
//       JSON.stringify(summary);

//     const controller = new AbortController();
//     timeoutId = setTimeout(function () {
//       controller.abort();
//     }, 40000); // 40 segundos de margen para procesamiento local

//     const response = await fetch(env.ollamaUrl + '/api/generate', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         model: env.llmModel,
//         prompt: promptText,
//         stream: false,
//       }),
//       signal: controller.signal,
//     });

//     if (!response.ok) {
//       throw new Error('Ollama respondió con código de estado HTTP ' + response.status);
//     }

//     const data = await response.json();
//     return data.response || defaultFallback;
//   } catch (error) {
//     if (error.name === 'AbortError') {
//       console.warn('[OLLAMA TIMEOUT] La IA superó los 40 segundos. Se activa contingencia.');
//     } else {
//       console.warn('[OLLAMA FALLBACK] Explicación de IA omitida por error local: ' + error.message);
//     }
//     return defaultFallback;
//   } finally {
//     if (timeoutId) {
//       clearTimeout(timeoutId);
//     }
//   }
// }

// module.exports = {
//   generateLlmExplanation: generateLlmExplanation,
// };


const env = require('../config/env');

async function generateLlmExplanation(violations) {
  const defaultFallback =
    'Nota: El análisis automatizado está disponible, pero la explicación asistida por IA no se completó a tiempo. Consulte los detalles técnicos adjuntos.';

  if (!violations || violations.length === 0) {
    return '¡Felicidades! No se detectaron errores de accesibilidad automáticos en este análisis.';
  }

  let timeoutId;

  try {
    console.log('[OLLAMA SERVICE] Conectando con IA local para procesar hallazgos de accesibilidad...');

    // Tomamos solo los primeros 3 hallazgos clave para mantener el prompt ultra liviano
    const summary = violations.slice(0, 3).map(function (v) {
      return {
        regla: v.id,
        impacto: v.impact,
      };
    });

    const promptText =
      'Resume en español en máximo 2 oraciones por qué estos fallos de accesibilidad impiden la navegación del usuario: ' +
      JSON.stringify(summary);

    const controller = new AbortController();
    timeoutId = setTimeout(function () {
      controller.abort();
    }, 40000); // 40 segundos de margen seguro

    const response = await fetch(env.ollamaUrl + '/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: env.llmModel,
        prompt: promptText,
        stream: false,
        options: {
          num_predict: 80, // Límite de tokens para una generación ultra rápida
          temperature: 0.2 // Mayor velocidad y precisión analítica
        }
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error('Ollama respondió con código HTTP ' + response.status);
    }

    const data = await response.json();
    console.log('[OLLAMA SUCCESS] Explicación generada por IA correctamente.');
    return data.response || defaultFallback;
  } catch (error) {
    if (error.name === 'AbortError') {
      console.warn('[OLLAMA TIMEOUT] La IA superó el tiempo límite. Se activó contingencia.');
    } else {
      console.warn('[OLLAMA FALLBACK] Explicación omitida: ' + error.message);
    }
    return defaultFallback;
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }
}

module.exports = {
  generateLlmExplanation: generateLlmExplanation,
}; 
