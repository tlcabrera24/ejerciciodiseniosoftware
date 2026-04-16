/**
 * src/routes/index.js
 * Router principal - agrega todos los sub-routers.
 * Patrón: Composite Router.
 */

'use strict';

const express = require('express');
const router = express.Router();
const productosRouter = require('./productos');

// Ruta raíz → redirige al listado de productos
router.get('/', (req, res) => res.redirect('/productos'));

// Montar sub-routers
router.use('/productos', productosRouter);

module.exports = router;
