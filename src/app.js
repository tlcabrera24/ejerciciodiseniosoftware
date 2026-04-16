/**
 * src/app.js
 * Punto de entrada principal de la aplicación.
 * Patrón: Application Bootstrap / Composition Root.
 * Principio: Single Responsibility - configura y arranca Express.
 */

'use strict';

const express = require('express');
const path = require('path');
const morgan = require('morgan');
const methodOverride = require('method-override');
const expressLayouts = require('express-ejs-layouts');

const config = require('../config/app');
const router = require('./routes/index');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const flashMessages = require('./middlewares/flashMessages');

const app = express();

// ── Motor de plantillas ────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Layout global (express-ejs-layouts)
app.use(expressLayouts);
app.set('layout', 'layouts/main');
app.set('layout extractScripts', true);
app.set('layout extractStyles', true);

// ── Middlewares generales ──────────────────────────────────────────────────────
app.use(morgan('dev'));                                      // Logger HTTP
app.use(express.urlencoded({ extended: true }));            // Body parser form
app.use(express.json());                                    // Body parser JSON
app.use(methodOverride('_method'));                         // PUT/DELETE desde forms
app.use(express.static(path.join(__dirname, '..', 'public'))); // Archivos estáticos

// ── Middlewares de aplicación ──────────────────────────────────────────────────
app.use(flashMessages);

// Variables globales disponibles en todas las vistas
app.use((req, res, next) => {
  res.locals.appName = config.app.name;
  res.locals.currentPath = req.path;
  next();
});

// ── Rutas ─────────────────────────────────────────────────────────────────────
app.use('/', router);

// ── Manejo de errores (siempre al final) ──────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Arranque del servidor ──────────────────────────────────────────────────────
const { port, host } = config.server;
app.listen(port, () => {
  console.log(`\n🚀 Servidor corriendo en: http://${host}:${port}`);
  console.log(`📦 Entorno: ${config.app.env}`);
  console.log(`📋 CRUD Productos: http://${host}:${port}/productos\n`);
});

module.exports = app; // Para tests
