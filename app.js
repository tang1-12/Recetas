/**
 * ═══════════════════════════════════════════════════════════════
 *  REPOSTERÍA INTERACTIVA — app.js
 *  Lógica completa del simulador de Hot Cakes y Pastel
 * ═══════════════════════════════════════════════════════════════
 *
 *  Módulos:
 *    1. DATOS DE RECETAS — Ingredientes y parámetros físicos reales
 *    2. MODELO DE COCCIÓN — Matemática del "Punto Perfecto"
 *    3. ESCENAS SVG — Generadores de animaciones por paso
 *    4. CONTROL DE PASOS — Navegación y estado de la UI
 *    5. INTERACCIÓN — Ingredientes, sliders, mezcla
 *    6. RESULTADO — Evaluación y puntuación final
 */

'use strict';

/* ═══════════════════════════════════════════════════════════════
   1. DATOS DE RECETAS — Ingredientes y física real
═══════════════════════════════════════════════════════════════ */

/**
 * Dataset completo de las dos recetas.
 * Incluye ingredientes, parámetros de cocción y datos químicos.
 */
const RECETAS = {

  hotcakes: {
    id:       'hotcakes',
    nombre:   'Hot Cakes Esponjosos',
    emoji:    '🥞',
    badge:    '🥞 Hot Cakes',
    color:    '#f9d580',

    // ── Ingredientes con datos culinarios/químicos reales ──────
    ingredientes: [
      {
        id:      'harina',
        emoji:   '🌾',
        nombre:  'Harina de trigo',
        cantidad: '200 g',
        rol:     'Estructura y gluten. Proporciona la red proteica base.',
      },
      {
        id:      'leche',
        emoji:   '🥛',
        nombre:  'Leche entera',
        cantidad: '250 ml',
        rol:     'Hidrata la harina y aporta lactosa (potencia el dorado Maillard).',
      },
      {
        id:      'huevo',
        emoji:   '🥚',
        nombre:  'Huevo',
        cantidad: '1 pieza',
        rol:     'Emulsifica y coagula al calor, dando estructura firme.',
      },
      {
        id:      'mantequilla',
        emoji:   '🧈',
        nombre:  'Mantequilla',
        cantidad: '30 g (derretida)',
        rol:     'Grasa que suaviza la textura e impermeabiliza el gluten.',
      },
      {
        id:      'polvo',
        emoji:   '⚗️',
        nombre:  'Polvo para hornear',
        cantidad: '10 g',
        rol:     'Libera CO₂ al calentarse → burbujas → esponjosidad.',
      },
    ],

    // ── Parámetros de cocción (sartén) ─────────────────────────
    coccion: {
      dispositivo:    'Sartén',
      icono:          '🍳',
      tempMin:        80,    // °C mínimo del slider
      tempMax:        250,   // °C máximo
      tempIdeal:      175,   // °C temperatura perfecta
      tempDeltaOk:    30,    // ±30 °C alrededor del ideal = "perfecto"
      tiempoMin:      0,     // min
      tiempoMax:      8,     // minutos totales del slider
      tiempoIdeal:    3,     // minutos ideales por lado
      tiempoPerfMin:  2.0,   // ventana perfecta inicio (min)
      tiempoPerfMax:  4.0,   // ventana perfecta fin (min)
      unidadTiempo:   'min',
    },

    // ── Procesos químicos que se activan según temperatura ─────
    quimica: [
      { id: 'co2',      icono: 'fa-wind',          texto: 'Liberación de CO₂ (polvo hornear)', tempActivacion: 60  },
      { id: 'maillard', icono: 'fa-fire',           texto: 'Reacción de Maillard (dorado)',     tempActivacion: 140 },
      { id: 'coagula',  icono: 'fa-egg',            texto: 'Coagulación de proteínas (huevo)',  tempActivacion: 70  },
      { id: 'gluten',   icono: 'fa-layer-group',    texto: 'Gelatinización del almidón',        tempActivacion: 80  },
    ],

    // Consejos por estado
    tips: {
      crudo:    '🌡️ Sube la temperatura. El polvo para hornear necesita calor (>60°C) para liberar CO₂.',
      perfecto: '✅ ¡Temperatura ideal! Verás burbujas en la superficie — es el CO₂ escapando. Hora de voltear.',
      caliente: '⚠️ Temperatura correcta pero necesita más tiempo para coagular las proteínas del huevo.',
      quemado:  '🔥 ¡Demasiado calor! La reacción de Maillard se vuelve pirólisis y quema los azúcares.',
    },
  },

  pastel: {
    id:       'pastel',
    nombre:   'Pastel Clásico de Vainilla',
    emoji:    '🎂',
    badge:    '🎂 Pastel',
    color:    '#f9c5d0',

    ingredientes: [
      {
        id:      'harina',
        emoji:   '🌾',
        nombre:  'Harina cernida',
        cantidad: '250 g',
        rol:     'Base estructural. Cernirla incorpora aire para un bizcocho más ligero.',
      },
      {
        id:      'azucar',
        emoji:   '🍬',
        nombre:  'Azúcar',
        cantidad: '200 g',
        rol:     'Endulza y participa en la reacción de Maillard para dorar la corteza.',
      },
      {
        id:      'mantequilla',
        emoji:   '🧈',
        nombre:  'Mantequilla (cremada)',
        cantidad: '100 g',
        rol:     'El cremado incorpora burbujas de aire que expanden en el horno.',
      },
      {
        id:      'huevos',
        emoji:   '🥚',
        nombre:  '3 Huevos',
        cantidad: '3 piezas',
        rol:     'Emulsifican, coagulan y dan color al bizcocho. Yema = grasa; Clara = proteína.',
      },
      {
        id:      'leche',
        emoji:   '🥛',
        nombre:  'Leche',
        cantidad: '120 ml',
        rol:     'Hidrata la harina y equilibra la consistencia de la mezcla.',
      },
      {
        id:      'vainilla',
        emoji:   '🌿',
        nombre:  'Extracto de vainilla',
        cantidad: '1 cdita',
        rol:     'Aromatiza y realza el sabor dulce percibido.',
      },
    ],

    coccion: {
      dispositivo:    'Horno',
      icono:          '🏠',
      tempMin:        80,
      tempMax:        250,
      tempIdeal:      175,
      tempDeltaOk:    20,    // ±20 °C (horno es más preciso)
      tiempoMin:      0,
      tiempoMax:      55,    // minutos totales
      tiempoIdeal:    30,    // minutos ideales (molde 20 cm)
      tiempoPerfMin:  25,
      tiempoPerfMax:  35,
      unidadTiempo:   'min',
    },

    quimica: [
      { id: 'aire',     icono: 'fa-wind',        texto: 'Expansión del aire atrapado (cremado)',  tempActivacion: 50  },
      { id: 'almid',    icono: 'fa-layer-group', texto: 'Gelatinización del almidón (harina)',    tempActivacion: 80  },
      { id: 'coagula',  icono: 'fa-egg',         texto: 'Coagulación de proteínas del huevo',    tempActivacion: 70  },
      { id: 'maillard', icono: 'fa-fire',        texto: 'Reacción de Maillard (corteza dorada)', tempActivacion: 140 },
      { id: 'caramel',  icono: 'fa-candy-cane',  texto: 'Caramelización del azúcar',             tempActivacion: 160 },
    ],

    tips: {
      crudo:    '🌡️ El horno debe precalentarse. A menos de 100°C el bizcocho no coagulará y quedará crudo.',
      perfecto: '✅ ¡Perfecto! La coagulación del huevo fija la estructura y Maillard dora la corteza uniformemente.',
      caliente: '⚠️ Temperatura correcta, dale más tiempo. Verifica con un palillo: debe salir limpio.',
      quemado:  '🔥 La corteza se carboniza antes de que el centro cuaje. Baja la temperatura y usa papel aluminio.',
    },
  },
};

/* ═══════════════════════════════════════════════════════════════
   2. MODELO MATEMÁTICO DE COCCIÓN
═══════════════════════════════════════════════════════════════

   Conceptos del modelo:
   ─────────────────────
   El "Punto Perfecto de Cocción" se define en un espacio 2D
   de (Temperatura × Tiempo).

   Función de idoneidad de temperatura: f_T(T)
     - Gaussiana centrada en T_ideal con σ = tempDeltaOk/2
     - Rango [0, 1]: 1 = temperatura perfecta, 0 = muy baja o muy alta

   Función de idoneidad de tiempo: f_t(t)
     - Trapezoidal:
         * < tiempoPerfMin → crudo (0 → sube)
         * [tiempoPerfMin, tiempoPerfMax] → perfecto (1)
         * > tiempoPerfMax → quemado (baja → 0 y sigue negativo)

   Score de cocción combinado:
     score = f_T(T) × f_t(t) × 100  (en %)

   Clasificación:
     score ≥ 70 → PERFECTO
     score 30-70 → En proceso
     score < 30 → CRUDO
     Si T > T_ideal + 2×σ y t > 0 → QUEMADO
*/

/**
 * Calcula el score gaussiano de temperatura.
 * Máximo en T_ideal, decae suavemente a ambos lados.
 *
 * @param {number} T      - Temperatura actual (°C)
 * @param {Object} coccion - Parámetros de cocción de la receta
 * @returns {number}       - Score [0, 1]
 */
function scoreTempGaussiano(T, coccion) {
  const { tempIdeal, tempDeltaOk } = coccion;
  const sigma = tempDeltaOk / 2;
  return Math.exp(-Math.pow(T - tempIdeal, 2) / (2 * sigma * sigma));
}

/**
 * Calcula el score trapezoidal de tiempo.
 * Zona perfecta = [tiempoPerfMin, tiempoPerfMax] (plano = 1).
 * Fuera de ella decae linealmente.
 *
 * @param {number} t      - Tiempo transcurrido (min)
 * @param {Object} coccion - Parámetros de cocción
 * @returns {number}       - Score [-1, 1] (negativo = quemado)
 */
function scoreTiempoTrapezoidal(t, coccion) {
  const { tiempoPerfMin, tiempoPerfMax, tiempoMax } = coccion;

  if (t < tiempoPerfMin) {
    // Zona cruda: sube linealmente de 0 a 1
    return t / tiempoPerfMin;
  } else if (t <= tiempoPerfMax) {
    // Zona perfecta
    return 1;
  } else {
    // Zona quemada: baja linealmente, puede volverse negativo
    const exPaso = (t - tiempoPerfMax) / (tiempoMax - tiempoPerfMax);
    return 1 - exPaso * 1.5;  // Penalización 1.5x por sobrecocción
  }
}

/**
 * Score combinado final de cocción.
 * Combina temperatura y tiempo en un único valor de estado.
 *
 * @param {number} T      - Temperatura (°C)
 * @param {number} t      - Tiempo (min) — valor real según slider
 * @param {Object} coccion - Parámetros de la receta
 * @returns {Object}       - {score, estado, pct, tip}
 */
function calcularEstadoCoccion(T, t, coccion, tips) {
  const fT = scoreTempGaussiano(T, coccion);
  const ft = scoreTiempoTrapezoidal(t, coccion);

  // Score bruto combinado: temperatura × tiempo
  const scoreCombinado = fT * ft;

  // Si temperatura muy alta Y hay tiempo → quemado forzado
  const tempMuyAlta = T > coccion.tempIdeal + coccion.tempDeltaOk * 1.5;
  const quemadoForzado = tempMuyAlta && t > coccion.tiempoPerfMin * 0.5;

  // Barra de progreso: mapeamos el score a posición visual [0, 100]
  // 0–33: crudo | 34–66: proceso | 67–100: quemado
  let barPct;
  if (quemadoForzado) {
    barPct = 90 + Math.min(10, (T - (coccion.tempIdeal + coccion.tempDeltaOk)) / 5);
  } else {
    // Usamos solo el tiempo para la posición en la barra (flujo temporal)
    const timePct = t / coccion.tiempoMax;
    barPct = Math.max(0, Math.min(100, timePct * 100));
  }

  // Determinar estado cualitativo
  let estado, tip;

  if (quemadoForzado) {
    estado = 'quemado';
    tip    = tips.quemado;
  } else if (t === 0 || T < 100) {
    estado = 'crudo';
    tip    = tips.crudo;
  } else if (scoreCombinado >= 0.55) {
    estado = 'perfecto';
    tip    = tips.perfecto;
  } else if (ft < 0) {
    estado = 'quemado';
    tip    = tips.quemado;
  } else if (fT < 0.4) {
    estado = 'crudo';
    tip    = tips.crudo;
  } else {
    estado = 'proceso';
    tip    = tips.caliente;
  }

  return {
    score:    parseFloat((scoreCombinado * 100).toFixed(1)),
    estado,
    barPct,
    tip,
    fT:       parseFloat((fT * 100).toFixed(0)),
    ft:       parseFloat((ft * 100).toFixed(0)),
  };
}

/* ═══════════════════════════════════════════════════════════════
   3. GENERADORES DE ESCENAS SVG
═══════════════════════════════════════════════════════════════ */

/**
 * Genera el SVG del PASO 1 (Bowl con ingredientes).
 * Cada ingrediente añadido cae al bowl con animación.
 *
 * @param {string}   recetaId   - 'hotcakes' | 'pastel'
 * @param {string[]} añadidos   - IDs de ingredientes ya añadidos
 * @returns {string}            - HTML del SVG
 */
function svgPaso1Bowl(recetaId, añadidos) {
  const totalIng = RECETAS[recetaId].ingredientes.length;
  const lleno    = añadidos.length / totalIng;

  // Color de la masa según mezcla
  const masaColor = recetaId === 'hotcakes' ? '#fde8c0' : '#f9d89b';
  const nivel     = 90 + lleno * 40;  // nivel de llenado en el bowl

  // Ingredientes flotando
  const emojiItems = RECETAS[recetaId].ingredientes.map((ing, i) => {
    const x   = 80 + (i % 3) * 60;
    const y   = 60 + Math.floor(i / 3) * 55;
    const vis = añadidos.includes(ing.id);
    return vis
      ? `<text x="${x}" y="${y}" font-size="24" text-anchor="middle"
               style="animation: caerIngrediente 0.5s ease forwards">
           ${ing.emoji}
         </text>`
      : `<text x="${x}" y="${y}" font-size="24" text-anchor="middle" opacity=".25">
           ${ing.emoji}
         </text>`;
  });

  // Burbujas en masa si está lista
  const burbujas = lleno >= 0.8 ? `
    <circle class="burbuja-svg" cx="140" cy="${nivel - 15}" r="4" fill="white" opacity=".6"/>
    <circle class="burbuja-svg" cx="170" cy="${nivel - 8}"  r="3" fill="white" opacity=".5"/>
    <circle class="burbuja-svg" cx="190" cy="${nivel - 20}" r="5" fill="white" opacity=".6"/>
    <circle class="burbuja-svg" cx="155" cy="${nivel - 25}" r="3" fill="white" opacity=".4"/>
  ` : '';

  return `
    <svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
      <!-- Fondo de cocina cálido -->
      <rect width="340" height="280" fill="#fdf6ed"/>

      <!-- Ingredientes en la parte superior -->
      ${emojiItems.join('')}

      <!-- Sombra del bowl -->
      <ellipse cx="175" cy="250" rx="85" ry="14" fill="rgba(139,94,60,.15)"/>

      <!-- Bowl exterior -->
      <path d="M90,${nivel - 5} Q90,240 175,245 Q260,240 260,${nivel - 5} Z"
            fill="#c8855a" opacity=".9"/>
      <!-- Bowl interior -->
      <path d="M95,${nivel} Q95,235 175,240 Q255,235 255,${nivel} Z"
            fill="${masaColor}"
            style="${lleno > 0 ? `animation: bowlPulse ${2 - lleno}s ease-in-out infinite` : ''}"/>
      <!-- Rim del bowl -->
      <ellipse cx="175" cy="${nivel}" rx="82" ry="14" fill="#d4956e"/>
      <ellipse cx="175" cy="${nivel}" rx="78" ry="11" fill="#f5c07a" opacity=".6"/>

      ${burbujas}

      <!-- Texto de progreso -->
      <text x="175" y="270" text-anchor="middle" font-family="Nunito, sans-serif"
            font-size="11" fill="#7a5640" font-weight="700">
        ${añadidos.length}/${totalIng} ingredientes añadidos
      </text>
    </svg>
  `;
}

/**
 * Genera el SVG del PASO 2 (Sartén para Hot Cakes).
 * La masa se infla según el estado de cocción.
 * Aparecen burbujas cuando el estado es "perfecto".
 *
 * @param {Object} estadoCoccion - Resultado de calcularEstadoCoccion()
 * @param {number} temp         - Temperatura actual
 * @returns {string}            - HTML del SVG
 */
function svgPaso2SartenHotcake(estadoCoccion, temp) {
  const { estado, barPct } = estadoCoccion;

  // Color de la masa según estado de cocción
  const colores = {
    crudo:    '#fde8c0',  // cruda, pálida
    proceso:  '#f9d89b',  // cociendo
    perfecto: '#f5c07a',  // dorada perfecta
    quemado:  '#8B4513',  // quemada oscura
  };
  const masaColor  = colores[estado] || '#fde8c0';

  // Factor de inflado [1.0 → 1.25] según progreso
  const infladoY   = 1 + (Math.min(barPct, 70) / 70) * 0.2;

  // Burbujas activas solo en perfecto
  const mostrarBurbujas = estado === 'perfecto' || estado === 'proceso';

  const burbujas = mostrarBurbujas ? `
    <circle class="burbuja-svg" cx="155" cy="118" r="5" fill="white" opacity=".7"/>
    <circle class="burbuja-svg" cx="180" cy="108" r="4" fill="white" opacity=".6"/>
    <circle class="burbuja-svg" cx="205" cy="115" r="6" fill="white" opacity=".7"/>
    <circle class="burbuja-svg" cx="170" cy="100" r="3" fill="white" opacity=".5"/>
    <circle class="burbuja-svg" cx="195" cy="95"  r="4" fill="white" opacity=".6"/>
  ` : '';

  // Vapor cuando hay calor
  const mostrarVapor = temp > 140;
  const vapor = mostrarVapor ? `
    <ellipse class="vapor-svg" cx="160" cy="80" rx="6"  ry="14" fill="rgba(255,255,255,.4)"/>
    <ellipse class="vapor-svg" cx="180" cy="70" rx="5"  ry="12" fill="rgba(255,255,255,.35)"/>
    <ellipse class="vapor-svg" cx="200" cy="78" rx="6"  ry="14" fill="rgba(255,255,255,.4)"/>
  ` : '';

  // Llama del fuego
  const llamas = temp > 100 ? `
    <ellipse cx="140" cy="228" rx="22" ry="10" fill="#f97316" opacity=".7"/>
    <ellipse cx="165" cy="225" rx="18" ry="10" fill="#fbbf24" opacity=".8"/>
    <ellipse cx="190" cy="228" rx="22" ry="10" fill="#f97316" opacity=".7"/>
    <ellipse cx="215" cy="225" rx="18" ry="10" fill="#fbbf24" opacity=".8"/>
  ` : '';

  return `
    <svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
      <rect width="340" height="280" fill="#fdf6ed"/>

      <!-- Indicador de temperatura -->
      <text x="30" y="30" font-family="Nunito, sans-serif" font-size="13"
            fill="#7a5640" font-weight="700">🌡️ ${temp}°C</text>

      <!-- Vapor -->
      ${vapor}

      <!-- Hot cake en la sartén -->
      <g transform="translate(0,0)">
        <!-- Masa inflándose (escala en Y) -->
        <g transform="translate(180,130) scale(1,${infladoY}) translate(-180,-130)">
          <!-- Masa inferior -->
          <ellipse cx="180" cy="145" rx="68" ry="16" fill="${masaColor}" opacity=".5"
                   class="masa-cociendo"/>
          <!-- Masa principal -->
          <ellipse cx="180" cy="130" rx="68" ry="20" fill="${masaColor}"
                   class="masa-cociendo"/>
        </g>
        ${burbujas}
      </g>

      <!-- Sartén body -->
      <rect x="98" y="155" width="164" height="50" rx="18" fill="#5c3520"/>
      <rect x="100" y="155" width="160" height="20" rx="10" fill="#8B5E3C"/>
      <!-- Borde brillante sartén -->
      <rect x="100" y="153" width="160" height="8"  rx="6"  fill="#c8855a" opacity=".6"/>

      <!-- Mango -->
      <rect x="258" y="163" width="62" height="18" rx="9" fill="#5c3520"/>
      <rect x="260" y="163" width="58" height="9"  rx="5" fill="#7a5640"/>

      <!-- Quemador -->
      <ellipse cx="180" cy="220" rx="75" ry="12" fill="#374151" opacity=".5"/>
      ${llamas}

      <!-- Estado emoji -->
      <text x="30" y="260" font-size="22">
        ${estado === 'crudo' ? '🌡️' : estado === 'perfecto' ? '✅' : estado === 'quemado' ? '🔥' : '⏳'}
      </text>
      <text x="60" y="260" font-family="Nunito,sans-serif" font-size="12"
            fill="#7a5640" font-weight="700">
        ${estado === 'crudo' ? 'Cruda' : estado === 'perfecto' ? '¡Lista para voltear!' : estado === 'quemado' ? 'Se quemó' : 'Cocinando...'}
      </text>
    </svg>
  `;
}

/**
 * Genera el SVG del PASO 2 para Pastel (Horno).
 * El pastel crece en el molde conforme avanza el tiempo y la temperatura.
 *
 * @param {Object} estadoCoccion - Resultado de calcularEstadoCoccion()
 * @param {number} temp          - Temperatura actual
 * @returns {string}             - HTML del SVG
 */
function svgPaso2HornoPastel(estadoCoccion, temp) {
  const { estado, barPct } = estadoCoccion;

  // Color del pastel por estado
  const colores = {
    crudo:    '#fde8c0',
    proceso:  '#f9d89b',
    perfecto: '#e8a030',
    quemado:  '#6b3a1f',
  };
  const pastelColor = colores[estado] || '#fde8c0';

  // Escala de crecimiento del bizcocho [0.7 → 1.0]
  const escala = 0.70 + (Math.min(barPct, 80) / 80) * 0.30;

  // Vapor del horno
  const vapor = temp > 120 ? `
    <ellipse class="vapor-svg" cx="120" cy="100" rx="8"  ry="18" fill="rgba(255,255,255,.3)"/>
    <ellipse class="vapor-svg" cx="170" cy="90"  rx="6"  ry="14" fill="rgba(255,255,255,.25)"/>
    <ellipse class="vapor-svg" cx="220" cy="100" rx="8"  ry="18" fill="rgba(255,255,255,.3)"/>
  ` : '';

  return `
    <svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
      <rect width="340" height="280" fill="#fdf6ed"/>

      <!-- Indicador temp -->
      <text x="20" y="28" font-family="Nunito,sans-serif" font-size="13"
            fill="#7a5640" font-weight="700">🌡️ ${temp}°C</text>

      <!-- Vapor -->
      ${vapor}

      <!-- Horno exterior -->
      <rect x="40"  y="55"  width="260" height="170" rx="18" fill="#5c3520"/>
      <!-- Horno interior -->
      <rect x="55"  y="70"  width="230" height="140" rx="10" fill="#1f1005"/>
      <!-- Luz interior del horno -->
      <rect x="55" y="70" width="230" height="140" rx="10"
            fill="rgba(255,160,50,.${Math.min(8, Math.floor(temp/30))})" opacity=".4"/>

      <!-- Rejilla del horno -->
      <line x1="60"  y1="175" x2="280" y2="175" stroke="#4a3020" stroke-width="3"/>
      <line x1="60"  y1="180" x2="280" y2="180" stroke="#4a3020" stroke-width="1.5"/>

      <!-- Molde del pastel con crecimiento -->
      <g transform="translate(170,175) scale(1,${escala}) translate(-170,-175)">
        <!-- Molde -->
        <rect x="100" y="152" width="140" height="35" rx="8" fill="#8B6043"/>
        <rect x="102" y="150" width="136" height="12" rx="5" fill="#c8855a"/>
        <!-- Bizcocho -->
        <rect x="108" y="130" width="124" height="28" rx="6" fill="${pastelColor}"
              class="masa-cociendo"/>
        <!-- Dorado superior -->
        <ellipse cx="170" cy="130" rx="62" ry="10"
                 fill="${estado === 'perfecto' || estado === 'quemado' ? '#d4956e' : pastelColor}"/>
      </g>

      <!-- Puerta del horno (vidrio) -->
      <rect x="55" y="70" width="230" height="140" rx="10"
            fill="none" stroke="#8B6043" stroke-width="3"/>
      <!-- Manija -->
      <rect x="155" y="220" width="30" height="8" rx="4" fill="#c8855a"/>

      <!-- Resistencias (visibles si temp > 150) -->
      ${temp > 150 ? `
        <path d="M60,240 Q100,235 140,240 Q180,235 220,240 Q260,235 280,240"
              stroke="#ef4444" stroke-width="3" fill="none" opacity=".7"/>
      ` : ''}

      <!-- Estado -->
      <text x="20" y="265" font-size="20">
        ${estado === 'perfecto' ? '🎂' : estado === 'quemado' ? '🔥' : '⏳'}
      </text>
      <text x="50" y="265" font-family="Nunito,sans-serif" font-size="12"
            fill="#7a5640" font-weight="700">
        ${estado === 'perfecto' ? '¡Bizcocho perfecto!' : estado === 'quemado' ? 'Demasiado calor' : 'Horneando...'}
      </text>
    </svg>
  `;
}

/**
 * Genera el SVG del PASO 3 (Resultado final).
 * Muestra el plato con el resultado según la puntuación obtenida.
 *
 * @param {string}  recetaId - 'hotcakes' | 'pastel'
 * @param {string}  estado   - Estado de cocción
 * @param {number}  score    - Score de cocción
 * @returns {string}         - HTML del SVG
 */
function svgPaso3Resultado(recetaId, estado, score) {
  if (recetaId === 'hotcakes') {
    const color = estado === 'perfecto' ? '#f5c07a' : estado === 'quemado' ? '#6b3a1f' : '#fde8c0';
    return `
      <svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
        <rect width="340" height="280" fill="#fdf6ed"/>
        <!-- Plato -->
        <ellipse cx="170" cy="210" rx="110" ry="20" fill="rgba(139,94,60,.15)"/>
        <ellipse cx="170" cy="202" rx="108" ry="22" fill="#e8e8d8"/>
        <ellipse cx="170" cy="200" rx="100" ry="18" fill="#f5f5ec"/>
        <!-- Stack de hot cakes -->
        <ellipse cx="170" cy="175" rx="70" ry="14" fill="${color}" opacity=".7"/>
        <ellipse cx="170" cy="163" rx="70" ry="14" fill="${color}"/>
        <ellipse cx="170" cy="152" rx="65" ry="14" fill="${color === '#f5c07a' ? '#f9d89b' : color}"/>
        <!-- Miel -->
        ${estado === 'perfecto' ? `
          <path d="M140,148 Q170,138 200,148 Q198,158 170,162 Q142,158 140,148Z"
                fill="#e8a030" opacity=".75"/>
        ` : ''}
        <!-- Burbujas si perfecto -->
        ${estado === 'perfecto' ? `
          <circle cx="148" cy="155" r="3" fill="white" opacity=".6"/>
          <circle cx="170" cy="148" r="4" fill="white" opacity=".5"/>
          <circle cx="192" cy="154" r="3" fill="white" opacity=".6"/>
        ` : ''}
        <!-- Estrellas si perfecto -->
        ${estado === 'perfecto' ? `
          <text x="40"  y="60"  font-size="28" style="animation:starPop .5s ease">⭐</text>
          <text x="258" y="60"  font-size="24" style="animation:starPop .7s ease">⭐</text>
          <text x="150" y="40"  font-size="36" style="animation:starPop .3s ease">🌟</text>
        ` : estado === 'quemado' ? `
          <text x="40"  y="60"  font-size="28">💨</text>
          <text x="258" y="60"  font-size="28">🔥</text>
        ` : `
          <text x="40"  y="60"  font-size="28">❄️</text>
          <text x="258" y="60"  font-size="28">⏳</text>
        `}
        <text x="170" y="265" text-anchor="middle" font-family="Playfair Display, serif"
              font-size="15" fill="#8B5E3C" font-weight="700">
          ${estado === 'perfecto' ? '¡Perfecto! 🥞' : estado === 'quemado' ? '¡Se quemó! 💔' : '¡Casi! 🌡️'}
        </text>
      </svg>
    `;
  } else {
    // Pastel
    const color = estado === 'perfecto' ? '#e8a030' : estado === 'quemado' ? '#5c2a10' : '#fde8c0';
    return `
      <svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
        <rect width="340" height="280" fill="#fdf6ed"/>
        <!-- Plato de presentación -->
        <ellipse cx="170" cy="220" rx="120" ry="22" fill="rgba(139,94,60,.12)"/>
        <ellipse cx="170" cy="212" rx="118" ry="24" fill="#e8e8d8"/>
        <ellipse cx="170" cy="210" rx="110" ry="20" fill="#f5f5ec"/>
        <!-- Pastel -->
        <rect x="100" y="155" width="140" height="58" rx="10" fill="${color}"/>
        <rect x="100" y="152" width="140" height="18" rx="8" fill="${color === '#e8a030' ? '#f9d89b' : color}" opacity=".8"/>
        <!-- Frosting -->
        ${estado === 'perfecto' ? `
          <ellipse cx="170" cy="152" rx="70" ry="12" fill="#fff5e6"/>
          <path d="M105,150 Q120,138 135,150 Q150,138 165,150 Q180,138 195,150 Q210,138 225,150 Q235,138 235,150"
                stroke="#fff5e6" stroke-width="7" fill="none" stroke-linecap="round"/>
          <circle cx="145" cy="135" r="8" fill="#e05555"/>
          <circle cx="170" cy="130" r="8" fill="#e05555"/>
          <circle cx="195" cy="135" r="8" fill="#e05555"/>
          <rect x="167" y="112" width="6" height="22" rx="3" fill="#f472b6"/>
          <ellipse cx="170" cy="110" rx="5" ry="7" fill="#fbbf24" opacity=".9"/>
        ` : ''}
        <!-- Estrellas resultado -->
        ${estado === 'perfecto' ? `
          <text x="35"  y="60" font-size="28" style="animation:starPop .4s ease">⭐</text>
          <text x="265" y="60" font-size="24" style="animation:starPop .6s ease">⭐</text>
          <text x="150" y="40" font-size="36" style="animation:starPop .2s ease">🌟</text>
        ` : estado === 'quemado' ? `
          <text x="35"  y="60" font-size="28">💨</text>
          <text x="265" y="60" font-size="28">🔥</text>
        ` : `
          <text x="35"  y="60" font-size="28">❄️</text>
          <text x="265" y="60" font-size="28">⏳</text>
        `}
        <text x="170" y="268" text-anchor="middle" font-family="Playfair Display, serif"
              font-size="15" fill="#8B5E3C" font-weight="700">
          ${estado === 'perfecto' ? '¡Pastel perfecto! 🎂' : estado === 'quemado' ? '¡Se quemó! 💔' : '¡Aún crudo! 🌡️'}
        </text>
      </svg>
    `;
  }
}

/* ═══════════════════════════════════════════════════════════════
   4. ESTADO GLOBAL DE LA APLICACIÓN
═══════════════════════════════════════════════════════════════ */

let app = {
  recetaId:         null,   // 'hotcakes' | 'pastel'
  pasoActual:       1,      // 1, 2, 3
  ingredientesAdded: [],    // IDs de ingredientes añadidos
  mezclado:         false,  // true cuando se mezcló
  tempSlider:       150,    // Temperatura en °C
  tiempoSlider:     0,      // Tiempo en % del slider (0–100)
  ultimoEstado:     null,   // Último estadoCoccion calculado
};

/* ═══════════════════════════════════════════════════════════════
   5. FUNCIONES DE CONTROL DE PASOS Y UI
═══════════════════════════════════════════════════════════════ */

/**
 * Muestra la pantalla del selector y oculta el simulador.
 */
function volverSelector() {
  document.getElementById('screen-selector').classList.add('active');
  document.getElementById('screen-sim').classList.remove('active');
  // Reiniciar estado
  app = {
    recetaId: null, pasoActual: 1,
    ingredientesAdded: [], mezclado: false,
    tempSlider: 150, tiempoSlider: 0, ultimoEstado: null,
  };
}

/**
 * Inicia la simulación de una receta.
 *
 * @param {string} recetaId - 'hotcakes' | 'pastel'
 */
function elegirReceta(recetaId) {
  app.recetaId = recetaId;
  app.pasoActual = 1;
  app.ingredientesAdded = [];
  app.mezclado = false;
  app.tiempoSlider = 0;
  app.tempSlider = 150;
  app.ultimoEstado = null;

  const receta = RECETAS[recetaId];

  // Cambiar badge
  document.getElementById('recipe-badge').textContent = receta.badge;

  // Mostrar pantalla sim
  document.getElementById('screen-selector').classList.remove('active');
  document.getElementById('screen-sim').classList.add('active');

  // Ir al paso 1
  renderizarPaso(1);
}

/**
 * Navega a un paso específico (desde los nodos del step-bar).
 *
 * @param {number} paso - Número de paso (1, 2 o 3)
 */
function irAPaso(paso) {
  if (paso > app.pasoActual) return; // No puede saltar hacia adelante
  renderizarPaso(paso);
}

/** Avanza al paso siguiente */
function pasoSiguiente() {
  if (app.pasoActual < 3) {
    renderizarPaso(app.pasoActual + 1);
  }
}

/** Retrocede al paso anterior */
function pasoAnterior() {
  if (app.pasoActual > 1) {
    renderizarPaso(app.pasoActual - 1);
  }
}

/**
 * Renderiza completamente un paso: escena SVG + panel de control.
 *
 * @param {number} paso - Número de paso (1, 2, 3)
 */
function renderizarPaso(paso) {
  app.pasoActual = paso;
  const receta = RECETAS[app.recetaId];

  // ── Actualizar barra de pasos ──────────────────────────────
  [1, 2, 3].forEach(n => {
    const node = document.getElementById(`step-node-${n}`);
    node.classList.toggle('active', n === paso);
    node.classList.toggle('done',   n < paso);
    if (n < 3) {
      document.getElementById(`step-line-${n}`)?.classList.toggle('done', n < paso);
    }
  });

  // ── Actualizar título y etiqueta ──────────────────────────
  const titulos = ['Integrando ingredientes', 'Cocinando', 'Resultado final'];
  document.getElementById('scene-title').textContent = titulos[paso - 1];
  document.getElementById('scene-step-label').textContent = `Paso ${paso} de 3`;

  // ── Botones de navegación ──────────────────────────────────
  document.getElementById('btn-anterior').disabled = (paso === 1);
  document.getElementById('btn-siguiente').style.display = (paso === 3) ? 'none' : 'flex';

  // ── Mostrar/ocultar secciones de control ──────────────────
  ['ctrl-paso1', 'ctrl-paso2', 'ctrl-paso3'].forEach((id, i) => {
    document.getElementById(id).classList.toggle('hidden', (i + 1) !== paso);
  });

  // ── Renderizar según paso ──────────────────────────────────
  switch (paso) {
    case 1: renderizarPaso1(); break;
    case 2: renderizarPaso2(); break;
    case 3: renderizarPaso3(); break;
  }
}

/* ── PASO 1: Ingredientes ─────────────────────────────────── */

/**
 * Renderiza el panel de ingredientes y el bowl SVG.
 */
function renderizarPaso1() {
  const receta = RECETAS[app.recetaId];

  // Generar lista de ingredientes
  const listaEl = document.getElementById('ingredients-list');
  listaEl.innerHTML = receta.ingredientes.map(ing => `
    <div class="ing-item ${app.ingredientesAdded.includes(ing.id) ? 'added' : ''}"
         id="ing-${ing.id}"
         onclick="toggleIngrediente('${ing.id}')">
      <span class="ing-emoji">${ing.emoji}</span>
      <div class="ing-info">
        <div class="ing-name">${ing.nombre}</div>
        <div class="ing-amount">${ing.cantidad}</div>
        <div class="ing-desc">${ing.rol}</div>
      </div>
      <div class="ing-check"><i class="fa-solid fa-check"></i></div>
    </div>
  `).join('');

  actualizarBowl();
}

/**
 * Alterna el estado de un ingrediente (añadido / no añadido).
 *
 * @param {string} ingId - ID del ingrediente
 */
function toggleIngrediente(ingId) {
  if (app.mezclado) return; // No se puede cambiar después de mezclar

  const idx = app.ingredientesAdded.indexOf(ingId);
  if (idx === -1) {
    app.ingredientesAdded.push(ingId);
  } else {
    app.ingredientesAdded.splice(idx, 1);
  }

  // Actualizar clase visual del ítem
  const itemEl = document.getElementById(`ing-${ingId}`);
  if (itemEl) itemEl.classList.toggle('added', app.ingredientesAdded.includes(ingId));

  actualizarBowl();
}

/**
 * Actualiza el SVG del bowl y la barra de progreso de mezcla.
 */
function actualizarBowl() {
  const receta = RECETAS[app.recetaId];
  const total  = receta.ingredientes.length;
  const añadidos = app.ingredientesAdded.length;
  const pct = (añadidos / total) * 100;

  // SVG bowl
  document.getElementById('scene-stage').innerHTML = svgPaso1Bowl(app.recetaId, app.ingredientesAdded);

  // Barra de mezcla
  document.getElementById('mix-bar-fill').style.width = pct + '%';

  const labelEl = document.getElementById('mix-label');
  if (añadidos === 0) {
    labelEl.textContent = 'Toca cada ingrediente para añadirlo al bowl';
  } else if (añadidos < total) {
    labelEl.textContent = `${añadidos} de ${total} ingredientes — ¡sigue agregando!`;
  } else {
    labelEl.textContent = '✅ ¡Todos los ingredientes listos para mezclar!';
  }

  // Habilitar botón de mezclar cuando estén todos los ingredientes
  const btnMezclar = document.getElementById('btn-mezclar');
  const todosAdded = añadidos === total;
  btnMezclar.disabled = !todosAdded || app.mezclado;
  btnMezclar.style.opacity = (todosAdded && !app.mezclado) ? '1' : '0.5';
  if (app.mezclado) {
    btnMezclar.innerHTML = '<i class="fa-solid fa-check"></i> ¡Mezclado!';
  }
}

/**
 * Ejecuta la animación de mezcla.
 */
function mezclarIngredientes() {
  const receta = RECETAS[app.recetaId];
  if (app.ingredientesAdded.length < receta.ingredientes.length) return;

  app.mezclado = true;

  // Animación del bowl (rotar el SVG)
  const stage = document.getElementById('scene-stage');
  stage.style.transition = 'transform 0.15s ease';
  let rotaciones = 0;
  const interval = setInterval(() => {
    const dir = rotaciones % 2 === 0 ? 3 : -3;
    stage.style.transform = `rotate(${dir}deg)`;
    rotaciones++;
    if (rotaciones >= 8) {
      clearInterval(interval);
      stage.style.transform = 'rotate(0deg)';
    }
  }, 120);

  // Actualizar label
  document.getElementById('mix-label').textContent = '🌀 ¡Mezclando la masa homogénea...!';
  document.getElementById('btn-mezclar').innerHTML = '<i class="fa-solid fa-check"></i> ¡Mezclado!';
  document.getElementById('btn-mezclar').disabled = true;

  // Re-renderizar bowl con masa mezclada
  setTimeout(() => {
    actualizarBowl();
    document.getElementById('mix-label').textContent = '✅ Masa lista — pasa al siguiente paso';
  }, 1200);
}

/* ── PASO 2: Cocción ──────────────────────────────────────── */

/**
 * Renderiza la escena inicial de cocción con los controles del slider.
 */
function renderizarPaso2() {
  const receta = RECETAS[app.recetaId];
  const { coccion } = receta;

  // Configurar slider de temperatura
  const slTemp = document.getElementById('sl-temp');
  slTemp.min   = coccion.tempMin;
  slTemp.max   = coccion.tempMax;
  slTemp.value = app.tempSlider;

  // Configurar slider de tiempo con rango real
  document.getElementById('sl-tiempo').value = app.tiempoSlider;
  document.getElementById('tiempo-max-label').textContent = `${coccion.tiempoMax} ${coccion.unidadTiempo}`;
  document.getElementById('ctrl-paso2').querySelector('.ctrl-minmax:last-of-type').children[0].textContent =
    `0 ${coccion.unidadTiempo}`;

  // Renderizar química inicial
  renderizarQuimica(app.tempSlider, receta);

  // Actualizar escena y estado
  onCoccionChange();
}

/**
 * Callback de sliders de cocción.
 * Recalcula el estado y actualiza toda la UI de cocción.
 */
function onCoccionChange() {
  const receta = RECETAS[app.recetaId];
  const { coccion, tips, quimica } = receta;

  app.tempSlider  = parseInt(document.getElementById('sl-temp').value,   10);
  app.tiempoSlider = parseInt(document.getElementById('sl-tiempo').value, 10);

  // Convertir el slider de tiempo (0–100) a minutos reales
  const tiempoReal = (app.tiempoSlider / 100) * coccion.tiempoMax;

  // Actualizar displays
  document.getElementById('disp-temp').textContent   = `${app.tempSlider}°C`;
  document.getElementById('disp-tiempo').textContent =
    `${tiempoReal.toFixed(1)} ${coccion.unidadTiempo}`;

  // Fill del slider de tiempo
  document.getElementById('sl-tiempo').style.setProperty('--pct', app.tiempoSlider + '%');

  // ── Calcular estado de cocción ─────────────────────────────
  const estadoCoccion = calcularEstadoCoccion(app.tempSlider, tiempoReal, coccion, tips);
  app.ultimoEstado = estadoCoccion;

  // ── Actualizar barra de progreso ───────────────────────────
  const fillEl = document.getElementById('cooking-progress-fill');
  fillEl.style.width = Math.max(2, estadoCoccion.barPct) + '%';

  // Color de la barra según estado
  const coloresBarra = {
    crudo:    'linear-gradient(90deg, #87ceeb, #a8d8ea)',
    proceso:  'linear-gradient(90deg, #87ceeb, #7bc67a)',
    perfecto: 'linear-gradient(90deg, #7bc67a, #5aad5a)',
    quemado:  'linear-gradient(90deg, #f9d580, #e05555)',
  };
  fillEl.style.background = coloresBarra[estadoCoccion.estado] || coloresBarra.proceso;

  // Porcentaje mostrado
  document.getElementById('cooking-pct').textContent = `${estadoCoccion.score}%`;

  // Label de estado
  const stateEl = document.getElementById('cooking-state-label');
  const stateTextos = {
    crudo:    { icon: 'fa-snowflake',            texto: '❄️ Crudo — Necesita más calor o tiempo', clase: 'state-crudo' },
    proceso:  { icon: 'fa-rotate',               texto: '⏳ En proceso — Va bien, no te desesperes', clase: '' },
    perfecto: { icon: 'fa-circle-check',          texto: '✅ ¡Punto Perfecto de Cocción!', clase: 'state-perfecto' },
    quemado:  { icon: 'fa-triangle-exclamation', texto: '🔥 Quemado — Demasiado calor/tiempo', clase: 'state-quemado' },
  };
  const stateInfo = stateTextos[estadoCoccion.estado];
  stateEl.className = `cooking-state-label ${stateInfo.clase}`;
  document.getElementById('cooking-state-text').textContent = stateInfo.texto;

  // Tips dinámico
  document.getElementById('cooking-tips').innerHTML =
    `<p>${estadoCoccion.tip}</p>`;

  // ── Actualizar escena SVG ──────────────────────────────────
  const sceneSVG = app.recetaId === 'hotcakes'
    ? svgPaso2SartenHotcake(estadoCoccion, app.tempSlider)
    : svgPaso2HornoPastel(estadoCoccion, app.tempSlider);
  document.getElementById('scene-stage').innerHTML = sceneSVG;

  // ── Actualizar procesos químicos activos ───────────────────
  renderizarQuimica(app.tempSlider, receta);
}

/**
 * Renderiza los indicadores de procesos químicos activos/inactivos.
 *
 * @param {number} temp   - Temperatura actual
 * @param {Object} receta - Objeto de receta
 */
function renderizarQuimica(temp, receta) {
  const el = document.getElementById('quimica-items');
  if (!el) return;

  el.innerHTML = receta.quimica.map(proc => {
    const activo = temp >= proc.tempActivacion;
    return `
      <div class="quimica-item ${activo ? 'q-active' : 'q-inactive'}">
        <i class="fa-solid ${proc.icono}"></i>
        <span>${proc.texto}</span>
        <span style="margin-left:auto;font-size:.7rem;font-weight:800">
          ${activo ? '✅ Activo' : `≥${proc.tempActivacion}°C`}
        </span>
      </div>
    `;
  }).join('');
}

/* ── PASO 3: Resultado ────────────────────────────────────── */

/**
 * Renderiza el resultado final con puntuación y evaluación.
 */
function renderizarPaso3() {
  const receta = RECETAS[app.recetaId];
  const estado = app.ultimoEstado?.estado ?? 'crudo';
  const score  = app.ultimoEstado?.score  ?? 0;

  // SVG resultado
  document.getElementById('scene-stage').innerHTML =
    svgPaso3Resultado(app.recetaId, estado, score);

  // Contenido del card de resultado
  const evaluaciones = {
    perfecto: {
      icon:   '🏆',
      titulo: '¡Chef Perfecto!',
      desc:   `Tu ${receta.nombre} está en el punto ideal. Las proteínas del huevo coagularon correctamente, la reacción de Maillard doró la superficie y ${app.recetaId === 'hotcakes' ? 'el CO₂ del polvo para hornear creó una textura esponjosa perfecta' : 'el bizcocho creció uniformemente gracias al aire atrapado en el cremado'}.`,
    },
    quemado: {
      icon:   '😅',
      titulo: '¡Demasiado calor!',
      desc:   `La pirólisis degradó los azúcares y proteínas. La reacción de Maillard superó su punto óptimo y llegó a la carbonización. La próxima vez: ${app.recetaId === 'hotcakes' ? 'usa fuego medio (175°C) y no más de 3 min por lado' : 'hornea a 175°C por 30 min y cubre con papel aluminio si se dora rápido'}.`,
    },
    crudo: {
      icon:   '🌡️',
      titulo: 'Aún crudo — ¡Más calor!',
      desc:   `Las proteínas del huevo no coagularon (necesitan >70°C) y ${app.recetaId === 'hotcakes' ? 'el polvo para hornear no liberó suficiente CO₂' : 'el almidón de la harina no gelatinizó'}. Necesitas más temperatura y/o tiempo de cocción.`,
    },
    proceso: {
      icon:   '⏳',
      titulo: 'Casi perfecto',
      desc:   'La cocción avanza bien, pero necesitas ajustar los parámetros. Regresa al Paso 2 y afina la temperatura y el tiempo.',
    },
  };

  const eval_ = evaluaciones[estado] || evaluaciones.proceso;

  // Puntuación sobre 100
  const puntuacion = Math.min(100, Math.round(estado === 'perfecto' ? 85 + Math.random() * 15 :
                                               estado === 'proceso'  ? 40 + score * 0.3 :
                                               estado === 'quemado'  ? 10 + Math.random() * 15 :
                                                                        5  + Math.random() * 20));

  document.getElementById('resultado-card').innerHTML = `
    <div class="resultado-icon">${eval_.icon}</div>
    <div class="resultado-titulo">${eval_.titulo}</div>
    <div class="resultado-score">${puntuacion}<span style="font-size:1rem">/100</span></div>
    <div class="resultado-score-label">Puntuación de Chef</div>
    <div class="resultado-desc">${eval_.desc}</div>
    <hr style="border:none;border-top:1.5px solid var(--cream-dark);margin:.25rem 0">
    <div style="font-size:.75rem;color:var(--tx-3);font-weight:600">
      <i class="fa-solid fa-flask-vial"></i> Temperatura usada: <strong>${app.tempSlider}°C</strong> |
      Score de cocción: <strong>${app.ultimoEstado?.score ?? 0}%</strong>
    </div>
  `;
}

/* ═══════════════════════════════════════════════════════════════
   8. INICIALIZACIÓN
═══════════════════════════════════════════════════════════════ */

window.addEventListener('DOMContentLoaded', () => {
  // Mostrar pantalla selector como activa por defecto
  document.getElementById('screen-selector').classList.add('active');
});
