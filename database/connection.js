const { Database } = require('bun:sqlite');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const dbPath = path.resolve(process.env.DATABASE_URL || 'db/showtracker.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

// Inicializar la base de datos SQLite nativa de Bun de forma síncrona
const db = new Database(dbPath);

// Habilitar claves foráneas
db.exec('PRAGMA foreign_keys = ON');

module.exports = db;
