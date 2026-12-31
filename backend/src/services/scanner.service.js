const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;

/**
 * Servicio encargado de abrir una URL, inyectar y ejecutar el motor de axe-core
 * utilizando un contexto de navegación aislado para cumplir con los requisitos de la librería.
 */
const runAxeScan = async (url) => {
  let browser;
  let context;
  try {
    // 1. Lanzamos la instancia del navegador (headless)
    browser = await chromium.launch({ headless: true });

    // 2. Creamos un contexto de navegación aislado (Requisito estricto de @axe-core/playwright)
    context = await browser.newContext();

    // 3. Abrimos la página dentro de ese contexto limpio
    const page = await context.newPage();

    // 4. Navegamos a la URL objetivo con un tiempo de espera prudente
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    
    // 5. Ejecutamos el análisis de accesibilidad WCAG sobre la página aislada
    const results = await new AxeBuilder({ page }).analyze();
    
    // 6. Cerramos ordenadamente el contexto y el navegador para liberar memoria
    await context.close();
    await browser.close();
    
    return {
      violations: results.violations || [],
      passesCount: results.passes ? results.passes.length : 0,
    };
  } catch (error) {
    // En caso de excepción, nos aseguramos de no dejar procesos del sistema operativo colgados
    if (context) await context.close().catch(() => {});
    if (browser) await browser.close().catch(() => {});
    throw new Error(`Error en el motor axe-core: ${error.message}`);
  }
};

module.exports = { runAxeScan };