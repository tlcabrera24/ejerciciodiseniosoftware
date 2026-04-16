/**
 * config/app.js
 * Configuración centralizada de la aplicación.
 * Principio: Single Responsibility - solo gestiona configuración.
 */

'use strict';

const config = {
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost',
  },
  app: {
    name: 'CRUD Express EJS',
    version: '1.0.0',
    env: process.env.NODE_ENV || 'development',
  },
  pagination: {
    defaultLimit: 10,
    maxLimit: 100,
  },
};

module.exports = config;
