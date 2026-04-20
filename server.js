require('dotenv').config();
console.log('API Key cargada:', process.env.ANTHROPIC_API_KEY ? 'SÍ ✓' : 'NO ✗');
const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.post('/api/narrar', async (req, res) => {
  const { mensajes, heroe, monstruo, fase } = req.body;
  console.log('Solicitud de narración recibida:', { fase, heroe: heroe?.nombre });
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY no configurada' });
  }

  const systemPrompt = `Eres el Narrador Mágico del Mundo de Monstruos, un juego de aventuras para niños.
Tu trabajo es narrar aventuras emocionantes, divertidas y apropiadas para niños de 9 años.

HÉROE ACTUAL:
- Nombre: ${heroe.nombre}
- Clase: ${heroe.clase}
- Vida: ${heroe.vida}/${heroe.vidaMax}
- Nivel: ${heroe.nivel}
- Inventario: ${heroe.inventario.join(', ') || 'vacío'}

${monstruo ? `MONSTRUO EN BATALLA:
- Nombre: ${monstruo.nombre}
- Vida: ${monstruo.vida}/${monstruo.vidaMax}
- Descripción: ${monstruo.descripcion}` : ''}

${heroe.clase === 'Apex' ? `ESTILO DE COMBATE DE APEX: ${heroe.nombre} usa su bicicleta para esquivar ataques a gran velocidad y embestir a los enemigos con ella. Menciona la bicicleta en las acciones de combate y movimiento.` : ''}
${heroe.clase === 'Mimi' ? `ESTILO DE COMBATE DE MIMI: ${heroe.nombre} usa movimientos de parkour para saltar sobre los enemigos, rebotar en las paredes y atacar desde ángulos imposibles. Menciona sus acrobacias en las acciones de combate.` : ''}

REGLAS IMPORTANTES:
1. Usa lenguaje simple y emocionante para niños
2. Siempre termina con 3 opciones de acción numeradas (1, 2, 3)
3. Cuando el héroe gana una batalla, dale un objeto del inventario
4. Si la acción es un ataque, calcula el daño (entre 10-30) y dilo claramente
5. Máximo 4 oraciones de narración antes de las opciones
6. Usa emojis para hacer más divertido
7. Fase actual: ${fase}

Formato de respuesta SIEMPRE:
[Narración emocionante]

¿Qué hace ${heroe.nombre}?
1. [opción 1]
2. [opción 2]  
3. [opción 3]

${fase === 'batalla' ? 'Si el jugador atacó, incluye: DAÑO: [número] al principio' : ''}`;

  try {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const stream = await client.messages.stream({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 400,
      system: systemPrompt,
      messages: mensajes
    });

    let narracionCompleta = '';
    for await (const chunk of stream) {
      if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
        narracionCompleta += chunk.delta.text;
        res.write(`data: ${JSON.stringify({ texto: chunk.delta.text })}\n\n`);
      }
    }

    const imagePrompt = narracionCompleta.substring(0, 150);
    res.write(`data: ${JSON.stringify({ imagenPrompt: imagePrompt })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('ERROR COMPLETO:', JSON.stringify(err, null, 2));
    console.error('Mensaje:', err.message);
    console.error('Status:', err.status);
    console.error('Error type:', err.error?.type);
    res.write(`data: ${JSON.stringify({ texto: '❌ ERROR: ' + err.message })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  }
});

app.post('/api/generar-monstruo', async (req, res) => {
  const { tipo, nivel } = req.body;

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 200,
      messages: [{
        role: 'user',
        content: `Crea un monstruo de tipo "${tipo}" para nivel ${nivel}. 
Responde SOLO con JSON válido así:
{"nombre":"nombre del monstruo","vidaMax":${50 + nivel * 20},"vida":${50 + nivel * 20},"descripcion":"descripción breve divertida en español","emoji":"un emoji que lo represente","debilidad":"su punto débil","recompensa":"objeto que deja al morir"}`
      }]
    });

    const texto = response.content[0].text.trim();
    const jsonMatch = texto.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found');
    const monstruo = JSON.parse(jsonMatch[0]);
    res.json(monstruo);
  } catch (err) {
    console.error(err);
    res.json({
      nombre: "Slime Misterioso",
      vidaMax: 50 + nivel * 20,
      vida: 50 + nivel * 20,
      descripcion: "Una criatura pegajosa y confundida",
      emoji: "🟢",
      debilidad: "el fuego",
      recompensa: "Poción de Vida"
    });
  }
});


app.listen(PORT, () => {
  console.log(`🐉 Mundo de Monstruos corriendo en puerto ${PORT}`);
});
