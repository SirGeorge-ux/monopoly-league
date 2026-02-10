import { db, User, GameType } from 'astro:db';

export default async function() {
  // 1. Insertar JUEGOS (Catálogo inicial)
  await db.insert(GameType).values([
    { 
      name: 'Monopoly Clásico', 
      points: 5, 
      description: `El juego clásico de comercio de propiedades.
            
            📜 REGLAS DE LA CASA:
            1. Si caes en la casilla de salida exacto, cobras 400M.
            2. El dinero de las multas se pone en el centro y quien caiga en Parking Gratuito se lo lleva.
            3. No se permiten préstamos entre jugadores.`
    },
    { 
      name: 'Monopoly Deal', 
      points: 3, 
      description: `Versión rápida de cartas. El objetivo es conseguir 3 grupos de propiedades.
            
            📜 REGLAS DE LA CASA:
            - Se pueden jugar hasta 3 cartas "Pass Go" en un mismo turno.
            - Si te quedas sin cartas, robas 5 en el siguiente turno.`
    },
    { 
      name: 'Monopoly Cheaters', 
      points: 10, 
      description: 'Hacer trampas es legal si no te pillan.' 
    },
  ]);

  // 2. Insertar USUARIOS DE PRUEBA
  // Nota: Ponemos contraseñas falsas por ahora porque estamos probando
  await db.insert(User).values([
    { 
      name: 'Admin', 
      alias: 'El Banquero', 
      email: 'admin@monopoly.com', 
      password_hash: 'secret123' 
    },
    { 
      name: 'Pepe', 
      alias: 'El Especulador', 
      email: 'pepe@monopoly.com', 
      password_hash: 'secret123' 
    },
	{ 
      name: 'Antonio', 
      alias: 'El Comunista', 
      email: 'antonio@monopoly.com', 
      password_hash: 'secret123' 
    }
  ]);
  
  console.log('✅ ¡Base de datos sembrada con éxito!');
}