/**
 * config/database.js
 * Simulación de base de datos en memoria.
 * En producción reemplazar por conexión real (MySQL, PostgreSQL, MongoDB, etc.)
 */

'use strict';

// Base de datos en memoria (simula una tabla de productos)
const db = {
  productos: [
    {
      id: '1',
      nombre: 'Laptop Pro 15"',
      descripcion: 'Laptop de alta gama con procesador Intel i9 y 32GB RAM',
      precio: 2499.99,
      cantidad: 10,
      categoria: 'Electrónica',
      createdAt: new Date('2024-01-10').toISOString(),
      updatedAt: new Date('2024-01-10').toISOString(),
    },
    {
      id: '2',
      nombre: 'Teclado Mecánico RGB',
      descripcion: 'Teclado mecánico con switches Cherry MX y retroiluminación RGB',
      precio: 149.99,
      cantidad: 50,
      categoria: 'Periféricos',
      createdAt: new Date('2024-01-12').toISOString(),
      updatedAt: new Date('2024-01-12').toISOString(),
    },
    {
      id: '3',
      nombre: 'Monitor 4K 27"',
      descripcion: 'Monitor UHD con panel IPS, 144Hz y soporte HDR',
      precio: 799.99,
      cantidad: 15,
      categoria: 'Electrónica',
      createdAt: new Date('2024-01-15').toISOString(),
      updatedAt: new Date('2024-01-15').toISOString(),
    },
  ],
};

module.exports = db;
