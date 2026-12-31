const { query } = require('../config/db');

const submitFeedback = async (req, res, next) => {
  try {
    const { sessionId, score, comment, meetingRequested } = req.body;

    // Validación de presencia
    if (!sessionId || score === undefined) {
      return res.status(400).json({ error: true, message: 'Se requiere un sessionId y un score.' });
    }

    // NUEVO: Validar que el formato del sessionId sea un UUID válido antes de consultar la BD
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(sessionId)) {
      return res.status(400).json({ error: true, message: 'El formato del sessionId no es un UUID válido.' });
    }

    // Validar rango de score
    if (score < 1 || score > 10) {
      return res.status(400).json({ error: true, message: 'El score debe ser un entero de 1 a 10.' });
    }

    // Consulta segura
    const result = await query(
      'UPDATE sessions SET score = $1, comment = $2, meeting_requested = $3 WHERE id = $4 RETURNING id, score, comment, meeting_requested',
      [score, comment || null, !!meetingRequested, sessionId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: true, message: 'Sesión no encontrada o expirada.' });
    }

    res.status(200).json({
      error: false,
      message: 'Retroalimentación persistida correctamente.',
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitFeedback };