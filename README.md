# 🐉 Mundo de Monstruos

Un juego de aventuras RPG por texto, creado con Claude AI.
**Hecho con amor por [tu nombre] y Juan Sebastián** 🎮

## ¿Qué es este juego?

- 4 clases de héroe: Guerrero, Mago, Arquero, Druida
- Narrador IA que inventa la historia en tiempo real
- Sistema de batallas por turnos
- Inventario y objetos
- Subir de nivel
- ¡Monstruos generados por IA!

## Cómo ejecutar localmente

### 1. Instala las dependencias
```bash
npm install
```

### 2. Crea el archivo .env
```bash
echo "ANTHROPIC_API_KEY=tu_api_key_aqui" > .env
```
Obtén tu API key en: https://console.anthropic.com

### 3. Ejecuta el servidor
```bash
npm start
```

### 4. Abre el juego
Ve a: http://localhost:3000

---

## Cómo publicar en Railway 🚀

### Paso 1: Sube el código a GitHub
```bash
git init
git add .
git commit -m "Mi primer juego con Claude!"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mundo-monstruos.git
git push -u origin main
```

### Paso 2: Crea un proyecto en Railway
1. Ve a https://railway.app
2. Haz clic en "New Project"
3. Elige "Deploy from GitHub repo"
4. Selecciona tu repositorio `mundo-monstruos`

### Paso 3: Agrega la API Key de Anthropic
1. En Railway, ve a tu proyecto
2. Haz clic en "Variables"
3. Agrega: `ANTHROPIC_API_KEY` = tu key de Anthropic

### Paso 4: ¡Listo! 🎉
Railway detecta automáticamente que es Node.js y lo despliega.
En 2 minutos tu juego estará en internet.

---

## Cómo agregar más cosas (aprende con Claude Code)

Aquí van ideas para que Juan Sebastián pida agregar:

- **Más clases**: "Claude, agrega una clase Ninja al juego"
- **Mapa visual**: "Claude, agrega un mapa con ASCII art"  
- **Música**: "Claude, agrega efectos de sonido con la Web Audio API"
- **Multijugador**: "Claude, agrega un modo donde dos jugadores comparten la historia"
- **Guardado en la nube**: "Claude, guarda el progreso con una base de datos"

## Estructura del proyecto

```
mundo-monstruos/
├── server.js          ← El servidor (Node.js + Express)
├── package.json       ← Dependencias del proyecto
├── railway.toml       ← Configuración de Railway
├── .gitignore         ← Archivos que NO van a GitHub
└── public/
    └── index.html     ← TODO el juego (HTML + CSS + JS)
```

---

*Creado aprendiendo con Claude AI* 🤖✨
