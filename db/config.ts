import { defineDb, defineTable, column } from 'astro:db';

// 1. Tabla de Usuarios (Tus amigos)
const User = defineTable({
  columns: {
    // El ID es el identificador único.
    id: column.number({ primaryKey: true }),
    
    // ??? -> Aquí falta el 'nombre real'. Es texto.
    name: column.text(),
    
    // ??? -> Aquí falta el 'alias'. Es texto.
    alias: column.text(),
    
    // ??? -> Aquí falta el 'avatar'. Es texto y debería ser opcional (por si no suben foto).
    avatar: column.text({ optional: true }),

    email: column.text({ unique: true }),

    password_hash: column.text()

  }
});

// 2. Tabla de Tipos de Monopoly (El catálogo)
const GameType = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    
    // Nombre del juego (ej: "Monopoly Deal")
    name: column.text({ default: "Monopoly Deal" }),

    points: column.number({ default: 2 }),
    
    // Reglas especiales o descripción. Opcional.
    description: column.text({ optional: true }),
  }
});

// Por ahora exportamos solo estas dos para probar
export default defineDb({
  tables: { User, GameType }
});