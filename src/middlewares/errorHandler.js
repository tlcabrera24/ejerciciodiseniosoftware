/**
 * src/middlewares/errorHandler.js
 * Middleware global de manejo de errores.
 * Principio: Single Responsibility - solo gestiona errores HTTP.
 */

'use strict';

const AppError = require('../utils/AppError');

/**
 * Middleware para rutas no encontradas (404)
 */
const notFound = (req, res, next) => {
  next(new AppError(`Ruta "${req.originalUrl}" no encontrada`, 404));
};

/**
 * Middleware de manejo centralizado de errores
 * Debe tener 4 parámetros para que Express lo reconozca como error handler
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const isDev = process.env.NODE_ENV !== 'production';

  console.error(`[ERROR ${statusCode}] ${err.message}`);
  if (isDev) console.error(err.stack);

  res.status(statusCode).render('error', {
    title: `Error ${statusCode}`,
    statusCode,
    message: err.isOperational ? err.message : 'Ha ocurrido un error inesperado en el servidor.',
    stack: isDev && !err.isOperational ? err.stack : null,
  });
};

module.exports = { notFound, errorHandler };
