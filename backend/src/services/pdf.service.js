const fs = require('fs').promises;
const path = require('path');
const { chromium } = require('playwright');

const generatePdfReport = async (sessionId, url, violations, aiExplanation) => {
  let browser;
  try {
    const outputDir = path.join(__dirname, '../../storage/reports');
    await fs.mkdir(outputDir, { recursive: true });
    
    const reportPath = path.join(outputDir, `${sessionId}.pdf`);

    // Intenta leer el logo corporativo de Pía si existe, de lo contrario devuelve vacío
    let logoBase64 = '';
    try {
      const logoPath = path.join(__dirname, '../assets/brand/logo.png');
      const logoBuffer = await fs.readFile(logoPath);
      logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`;
    } catch {
      console.warn('[PDF SERVICE] Logo no disponible. Renderizando alternativo.');
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Informe de Accesibilidad - TuAccesible</title>
        <style>
          body { font-family: Arial, sans-serif; color: #333; margin: 40px; }
          header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0056b3; padding-bottom: 10px; }
          .logo { max-height: 50px; }
          h1 { color: #0056b3; }
          .section { margin-top: 25px; }
          .violation-card { background: #fdf2f2; border-left: 5px solid #d9534f; padding: 15px; margin-bottom: 15px; }
          .ai-box { background: #f0f7ff; border-left: 5px solid #0056b3; padding: 15px; margin-top: 15px; }
        </style>
      </head>
      <body>
        <header>
          ${logoBase64 ? `<img src="${logoBase64}" class="logo" alt="Logo de TuAccesible" />` : '<strong>TuAccesible</strong>'}
          <span>ID de Sesión: ${sessionId}</span>
        </header>
        <main>
          <h1>Informe Técnico de Accesibilidad</h1>
          <p>Sitio analizado: <strong>${url}</strong></p>
          <p>Fecha de escaneo: ${new Date().toLocaleDateString('es-ES')}</p>
          
          <div class="section ai-box">
            <h2>Explicación de Inteligencia Artificial</h2>
            <p>${aiExplanation}</p>
          </div>

          <div class="section">
            <h2>Errores Encontrados (${violations.length})</h2>
            ${violations.length === 0 ? '<p>¡Excelente! No se han detectado violaciones de impacto automático.</p>' : ''}
            ${violations.map(v => `
              <div class="violation-card">
                <h3>Impacto: ${v.impact || 'Media'} - Regla: ${v.id}</h3>
                <p>${v.description}</p>
                <small>Ayuda: <a href="${v.helpUrl}">${v.helpUrl}</a></small>
              </div>
            `).join('')}
          </div>
        </main>
      </body>
      </html>
    `;

    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.setContent(htmlContent);
    await page.pdf({ path: reportPath, format: 'A4', printBackground: true });
    await browser.close();

    return reportPath;
  } catch (error) {
    if (browser) await browser.close();
    throw new Error(`Fallo en la generación de reporte PDF: ${error.message}`);
  }
};

module.exports = { generatePdfReport };