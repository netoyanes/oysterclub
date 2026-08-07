/* ============================================================================
   EL OYSTER CLUB · DATOS DEL MENÚ
   ----------------------------------------------------------------------------
   ÚNICA FUENTE DE VERDAD. La interfaz (app.js) solo lee esta estructura y la
   renderiza. Nunca escribas precios ni platillos en el HTML.

   Para ACTIVAR una sección o ítem:  cambia su `estado` a "activo".
   Para OCULTAR (sin borrar):         cambia su `estado` a "oculto".
   Para anunciar sin contenido:       cambia su `estado` a "proximamente".

   Estados válidos por sección e ítem:
     "activo"        -> se muestra al público.
     "proximamente"  -> muestra el nombre + etiqueta "Próximamente" (sin ítems).
     "oculto"        -> no se renderiza en absoluto.

   Precio: número (220), cadena de mercado ("Precio de mercado") o
           cadena libre ("Según selección"). `precio_copa` para vinos por copa.
           `precio: null` = ítem sin precio publicado (estilo carta impresa).

   Presentación por grupo (diseño "carta digital de bebidas"):
     estilo:            "display" (nombre grande + precio debajo)
                        "leader"  (renglón compacto con línea al precio)
                        "lista"   (renglones espaciados, estilo carta impresa)
                        (sin estilo = renglón clásico con puntos y precio a la
                         derecha; lo usan las secciones de comida)
     titulo_estilo:     "etiqueta" (versalitas espaciadas) | omitir (título grande)
     alineacion:        "izquierda" | "derecha" | "alternada" (ítems)
     alineacion_titulo: "izquierda" | "derecha" | "centro" (por defecto centro)
     nota_pie / precio: renglones finales del grupo (p. ej. Los Oyster Shots)
   ========================================================================== */

const MENU = {

  /* --------------------------------------------------------------------------
     IDENTIDAD DEL RESTAURANTE
     ------------------------------------------------------------------------ */
  restaurante: {
    nombre: "EL OYSTER CLUB",
    lema: "Marisquería de tres costas",
    costas: ["Atlántico europeo", "Mar de Cortés", "Pacífico californiano"],
    aviso_legal:
      "Precios en pesos mexicanos, IVA incluido. El consumo de mariscos crudos " +
      "o poco cocidos puede aumentar el riesgo de enfermedades transmitidas por " +
      "alimentos. Disponibilidad, especies y precios de mercado sujetos a " +
      "temporada, marea y pesca del día."
  },

  /* --------------------------------------------------------------------------
     BANNERS PROGRAMABLES
     ------------------------------------------------------------------------
     `dias`: 0=Dom, 1=Lun, 2=Mar, 3=Mié, 4=Jue, 5=Vie, 6=Sáb.
              [] o null = todos los días.
     `hora_inicio` / `hora_fin`: formato "HH:MM" 24h. null = todo el día.
     `siempre_visible`: true = se muestra aunque esté fuera de horario.
     ------------------------------------------------------------------------ */
  banners: [
    {
      id: "happy-hour-bebidas",
      titulo: "Happy Hour • 3:00 P.M. - 6:00 P.M.",
      texto: "2 x 1 en Martinis & Oyster Marys",
      dias: [],
      hora_inicio: "15:00",
      hora_fin: "18:00",
      siempre_visible: true,
      estado: "activo"
    },
    {
      id: "happy-hour-ostiones",
      titulo: "Happy Hour de Ostiones",
      texto: "Todos los días · 1 PM a 6 PM · Ostiones al natural $30 pza",
      dias: [],
      hora_inicio: "13:00",
      hora_fin: "18:00",
      siempre_visible: true,
      estado: "activo"
    }
  ],

  /* --------------------------------------------------------------------------
     SECCIONES
     ------------------------------------------------------------------------ */
  secciones: [

    /* ====================================================================
       BEBIDAS  (activa) — contenido tal cual la carta digital de bebidas
       ==================================================================== */
    {
      id: "bebidas",
      nombre: "Bebidas",
      subtitulo: null,
      estado: "activo",
      dias_visibles: null,
      grupos: [

        /* --- LOS OYSTER SHOTS --------------------------------------- */
        {
          nombre: "Los Oyster Shots",
          alineacion_titulo: "centro",
          estilo: "lista",
          alineacion: "izquierda",
          items: [
            { nombre: "Shot de Oyster Mary",  precio: null, estado: "activo" },
            { nombre: "Shot de Espumoso",     precio: null, estado: "activo" },
            { nombre: "Shot de Arrecife MC",  precio: null, estado: "activo" }
          ],
          nota_pie: "Acompañados de tres piezas de ostion",
          precio: 330
        },

        /* --- COCTELERÍA SIGNATURE ----------------------------------- */
        {
          nombre: "Coctelería Signature",
          titulo_estilo: "etiqueta",
          estilo: "display",
          alineacion: "izquierda",
          items: [
            { nombre: "Oyster Mary",    precio: 220, descripcion: "Jugo de tomate preparado con vodka", estado: "activo" },
            { nombre: "Mar Verde",      precio: 260, descripcion: "Syrup de eucalipto, chartreuse verde y tequileño blanco", estado: "activo" },
            { nombre: "Shiso Martini",  precio: 260, descripcion: "Vodka de shiso, vermut seco y aceite de shiso", estado: "activo" },
            { nombre: "Marea Blanca",   precio: 260, descripcion: "Vodka de ruibarbo, lychee, prosecco y syrup de cardamomo - romero", estado: "activo" },
            { nombre: "Arrecife MC",    precio: 260, descripcion: "Tequileño blanco, pepino y syrup de chile con limón amarillo", estado: "activo" },
            { nombre: "Pepino Martini", precio: 260, descripcion: "Vodka, vermut seco, pepino, albahaca y limón", estado: "activo" }
          ]
        },

        /* --- COCTELERÍA CLÁSICA ------------------------------------- */
        {
          nombre: "Coctelería Clásica",
          titulo_estilo: "etiqueta",
          estilo: "display",
          alineacion: "izquierda",
          items: [
            { nombre: "Mezcalita",        precio: 240, volumen_ml: 110, estado: "activo" },
            { nombre: "Margarita",        precio: 230, volumen_ml: 110, estado: "activo" },
            { nombre: "Cosmopolitan",     precio: 250, volumen_ml: 120, estado: "activo" },
            { nombre: "Martini",          precio: 270, volumen_ml: 90,  estado: "activo" },
            { nombre: "Espresso Martini", precio: 260, volumen_ml: 140, estado: "activo" },
            { nombre: "Negroni",          precio: 260, volumen_ml: 90,  estado: "activo" },
            { nombre: "Mezcal Negroni",   precio: 260, volumen_ml: 110, estado: "activo" },
            { nombre: "Old Fashioned",    precio: 260, volumen_ml: 90,  estado: "activo" },
            { nombre: "Naked & Famous",   precio: 280, volumen_ml: 120, estado: "activo" },
            { nombre: "Carajillo",        precio: 240, volumen_ml: 90,  estado: "activo" }
          ]
        },
        {
          nombre: null,
          estilo: "display",
          alineacion: "derecha",
          items: [
            { nombre: "St-Germain Spritz", precio: 280, volumen_ml: 160, estado: "activo" },
            { nombre: "Aperol Spritz",     precio: 260, volumen_ml: 160, estado: "activo" },
            { nombre: "Mezcal Spritz",     precio: 260, volumen_ml: 160, estado: "activo" }
          ]
        },

        /* --- MEZCAL & TEQUILA ---------------------------------------- */
        {
          nombre: "Mezcal & Tequila",
          titulo_estilo: "etiqueta",
          estilo: "display",
          alineacion: "izquierda",
          items: [
            { nombre: "400 Conejos",    precio: 220, unidad: "copa", estado: "activo" },
            { nombre: "Amarás Espadín", precio: 260, unidad: "copa", estado: "activo" },
            { nombre: "Montelobos",     precio: 260, unidad: "copa", estado: "activo" },
            { nombre: "Ojo de Tigre",   precio: 230, unidad: "copa", estado: "activo" }
          ]
        },
        {
          nombre: null,
          estilo: "display",
          alineacion: "derecha",
          items: [
            { nombre: "Dobel Diamante",    precio: 220, unidad: "copa", estado: "activo" },
            { nombre: "Don Julio 70",      precio: 270, unidad: "copa", estado: "activo" },
            { nombre: "7 Leguas Blanco",   precio: 190, unidad: "copa", estado: "activo" },
            { nombre: "7 Leguas Reposado", precio: 210, unidad: "copa", estado: "activo" },
            { nombre: "Tequileño",         precio: 190, unidad: "copa", estado: "activo" },
            { nombre: "1800 Cristalino",   precio: 220, unidad: "copa", estado: "activo" },
            { nombre: "Siete Machos",      precio: 190, unidad: "copa", estado: "activo" },
            { nombre: "Velvique",          precio: 290, unidad: "copa", estado: "activo" }
          ]
        },

        /* --- RON ------------------------------------------------------ */
        {
          nombre: "Ron",
          titulo_estilo: "etiqueta",
          alineacion_titulo: "izquierda",
          estilo: "display",
          alineacion: "izquierda",
          items: [
            { nombre: "Bacardí Blanco",    precio: 160, unidad: "copa", estado: "activo" },
            { nombre: "Matusalem Platino", precio: 170, unidad: "copa", estado: "activo" },
            { nombre: "Havana 7",          precio: 190, unidad: "copa", estado: "activo" },
            { nombre: "Zacapa 23",         precio: 240, unidad: "copa", estado: "activo" }
          ]
        },

        /* --- GINEBRA -------------------------------------------------- */
        {
          nombre: "Ginebra",
          titulo_estilo: "etiqueta",
          alineacion_titulo: "derecha",
          estilo: "display",
          alineacion: "derecha",
          items: [
            { nombre: "Bombay Sapphire", precio: 190, unidad: "copa", estado: "activo" },
            { nombre: "Tanqueray",       precio: 210, unidad: "copa", estado: "activo" },
            { nombre: "Hendrick's",      precio: 240, unidad: "copa", estado: "activo" }
          ]
        },

        /* --- WHISKY --------------------------------------------------- */
        {
          nombre: "Whisky",
          titulo_estilo: "etiqueta",
          alineacion_titulo: "izquierda",
          estilo: "display",
          alineacion: "izquierda",
          items: [
            { nombre: "Johnnie Walker Black Label", precio: 230, unidad: "copa", estado: "activo" },
            { nombre: "Bulleit",                    precio: 200, unidad: "copa", estado: "activo" },
            { nombre: "Jack Daniel's",              precio: 210, unidad: "copa", estado: "activo" },
            { nombre: "Chivas 12",                  precio: 230, unidad: "copa", estado: "activo" }
          ]
        },

        /* --- VODKA ---------------------------------------------------- */
        {
          nombre: "Vodka",
          titulo_estilo: "etiqueta",
          alineacion_titulo: "derecha",
          estilo: "display",
          alineacion: "derecha",
          items: [
            { nombre: "Stoli",      precio: 170, unidad: "copa", estado: "activo" },
            { nombre: "Grey Goose", precio: 220, unidad: "copa", estado: "activo" }
          ]
        },

        /* --- LICORES -------------------------------------------------- */
        {
          nombre: "Licores",
          titulo_estilo: "etiqueta",
          alineacion_titulo: "izquierda",
          estilo: "display",
          alineacion: "izquierda",
          items: [
            { nombre: "Fernet Branca", precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Licor 43",      precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Baileys",       precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Sambuca Negro", precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Strega",        precio: 190, unidad: "copa", estado: "activo" },
            { nombre: "Campari",       precio: 170, unidad: "copa", estado: "activo" },
            { nombre: "Aperol",        precio: 170, unidad: "copa", estado: "activo" }
          ]
        },

        /* --- VINOS ---------------------------------------------------- */
        {
          nombre: "Vinos",
          titulo_estilo: "etiqueta",
          estilo: "display",
          alineacion: "alternada",
          items: [
            { nombre: "Casa Madero 3V",        precio: 1450, estado: "activo" },
            { nombre: "Chenin Blanc Orgánico", precio: 1100, precio_copa: 220, estado: "activo" },
            { nombre: "Monte Xanic Chenin",    precio: 1450, estado: "activo" },
            { nombre: "Monteviña Blanco",      precio: 890,  precio_copa: 180, estado: "activo" },
            { nombre: "Casa Madero Rosado",    precio: 1100, estado: "activo" },
            { nombre: "Casa Madero 2V",        precio: 1200, precio_copa: 230, estado: "activo" },
            { nombre: "Freakshow Petit",       precio: 1790, estado: "activo" },
            { nombre: "Casa Madero Shiraz",    precio: 1200, precio_copa: 230, estado: "activo" },
            { nombre: "Edad Moderna Blanco",   precio: 1630, estado: "activo" },
            { nombre: "Hito Rosé",             precio: 920,  precio_copa: 190, estado: "activo" }
          ]
        },

        /* --- CERVEZA -------------------------------------------------- */
        {
          nombre: "Cerveza",
          alineacion_titulo: "izquierda",
          estilo: "leader",
          items: [
            { nombre: "Corona",           precio: 110, volumen_ml: 355, estado: "activo" },
            { nombre: "Victoria",         precio: 110, volumen_ml: 355, estado: "activo" },
            { nombre: "Pacífico Ballena", precio: 220, estado: "activo" },
            { nombre: "Miller High Life", precio: 220, estado: "activo" }
          ]
        },

        /* --- SIN ALCOHOL ---------------------------------------------- */
        {
          nombre: "Sin Alcohol",
          alineacion_titulo: "izquierda",
          estilo: "leader",
          items: [
            { nombre: "Limonada",     precio: 120, etiquetas: ["sin alcohol"], estado: "activo" },
            { nombre: "Agua Mineral", precio: 80,  volumen_ml: 355, etiquetas: ["sin alcohol"], estado: "activo" },
            { nombre: "Refresco",     precio: 80,  volumen_ml: 355, etiquetas: ["sin alcohol"], estado: "activo" },
            { nombre: "Agua Natural", precio: 70,  volumen_ml: 355, etiquetas: ["sin alcohol"], estado: "activo" }
          ]
        },

        /* --- CAFÉ ------------------------------------------------------ */
        {
          nombre: "Café",
          alineacion_titulo: "izquierda",
          estilo: "leader",
          items: [
            { nombre: "Americano", precio: 70, estado: "activo" },
            { nombre: "Espresso",  precio: 70, estado: "activo" },
            { nombre: "Latte",     precio: 80, estado: "activo" }
          ]
        },

        /* --- FUERA DE CARTA (ocultos, nunca se borran) ----------------- */
        {
          nombre: "Fuera de carta",
          estilo: "leader",
          items: [
            { nombre: "Modelo Especial",    precio: 120, volumen_ml: 355, estado: "oculto" },
            { nombre: "Negra Modelo",       precio: 120, volumen_ml: 355, estado: "oculto" },
            { nombre: "Pacífico",           precio: 110, volumen_ml: 355, estado: "oculto" },
            { nombre: "Mezcalita Black",    precio: 240, volumen_ml: 110, estado: "oculto" },
            { nombre: "Mezcalitas Sabores", precio: 240, volumen_ml: 110, descripcion: "Maracuyá, jamaica, pepino, toronja, tamarindo", estado: "oculto" },
            { nombre: "Margaritas Sabores", precio: 230, volumen_ml: 110, descripcion: "Maracuyá, jamaica, pepino, toronja, tamarindo", estado: "oculto" },
            { nombre: "Lemonade",           precio: 120, descripcion: "Maracuyá / Pepino / Jamaica", estado: "oculto" }
          ]
        }
      ]
    },

    /* ====================================================================
       LA BARRA DE CONCHAS  (activa) — menú corto soft opening
       ==================================================================== */
    {
      id: "barra-de-conchas",
      nombre: "La Barra de Conchas",
      subtitulo:
        "Selección viva del día según temporada y marea, servida sobre hielo. " +
        "Precio por pieza, excepto el callo de hacha.",
      estado: "activo",
      dias_visibles: null,
      grupos: [

        /* --- CONCHAS AL NATURAL ------------------------------------- */
        {
          nombre: "Conchas al natural",
          items: [
            {
              nombre: "Ostión / ostra al natural",
              precio: 55, unidad: "pza",
              descripcion: "Ostra fresca de la selección del día, abierta al momento y servida con limón amarillo, limón Eureka y salsas de la casa",
              etiquetas: ["crudo"], estado: "activo"
            },
            {
              nombre: "Almeja chocolata al natural",
              precio: 85, unidad: "pza",
              descripcion: "Almeja chocolata de sabor profundo y mineral, rasurada al momento y presentada sobre hielo con cítricos frescos",
              etiquetas: ["crudo"], estado: "activo"
            },
            {
              nombre: "Almeja reina al natural",
              precio: 105, unidad: "pza",
              descripcion: "Almeja reina de textura firme y dulzor marino, servida limpia, fría y lista para acompañarse con las salsas de la casa",
              etiquetas: ["crudo"], estado: "activo"
            },
            {
              nombre: "Callo de hacha al natural",
              precio: 250, unidad: "100 g", origen: "Mar de Cortés",
              descripcion: "Callo de hacha del Mar de Cortés, laminado al momento y servido con cítricos, flor de sal y el acompañamiento de la barra",
              etiquetas: ["crudo"], estado: "activo"
            }
          ]
        },

        /* --- PLATILLOS DE LA CASA (soft opening) -------------------- */
        {
          nombre: "Platillos de la casa",
          nota: "Selección del soft opening: ostión, almeja y callo de hacha.",
          items: [
            {
              nombre: "Callo de hacha a la mantequilla · 200 g",
              precio: 500, origen: "Francia · Mar de Cortés",
              descripcion: "Inspirado en las Coquilles Saint-Jacques: callo de hacha dorado en mantequilla noisette, glaseado con beurre blanc de vino blanco y echalote, terminado gratinado en su concha. Opción de agregar caviar según selección disponible",
              estado: "activo"
            },
            {
              nombre: "Almeja chocolata rasurada",
              precio: 175, origen: "Sonora · Sinaloa",
              descripcion: "Almeja chocolata abierta al momento con limón, salsa bruja y chiltepín; mineral, fresca y de picor aromático",
              etiquetas: ["crudo", "picante"], estado: "activo"
            },
            {
              nombre: "Callo de hacha en tres tiempos · 600 g",
              precio: 1500, origen: "Mar de Cortés",
              descripcion: "Tres expresiones del callo: crudo con leche de tigre de mango verde; tostado en mantequilla noisette; curado con sal de gusano, cítricos y chile. Para compartir",
              etiquetas: ["crudo", "para compartir"], estado: "activo"
            }
          ]
        }
      ],

      /* --- PREPARACIONES PARA CONCHAS (add-ons) --------------------- */
      addons: {
        titulo: "Preparaciones para conchas",
        nota: "El precio indicado se suma al costo de cada concha. Puede agregarse caviar a cualquier preparación; suplemento según selección y porción.",
        aplica_a: ["ostiones", "almejas"],
        items: [
          {
            nombre: "Mignonette clásica", sobreprecio: 7, origen: "Francia",
            descripcion: "Vinagre de vino tinto, echalote finamente picado y pimienta triturada; acidez limpia y clásica",
            estado: "activo"
          },
          {
            nombre: "Mignonette de granada y serrano", sobreprecio: 10, origen: "Francia · México",
            descripcion: "Granada fresca, vinagre, echalote y chile serrano; frutal, brillante y ligeramente picante",
            etiquetas: ["picante"], estado: "activo"
          },
          {
            nombre: "Estilo Mar de Cortés", sobreprecio: 7, origen: "Mar de Cortés",
            descripcion: "Salsa negra, limón, pepino fresco y chiltepín sonorense; intensa, cítrica y picante",
            etiquetas: ["picante"], estado: "activo"
          },
          {
            nombre: "Kilpatrick de longaniza", sobreprecio: 20,
            descripcion: "Gratinada con reducción de salsa inglesa, mantequilla y longaniza dorada, superficie caramelizada y ahumada",
            estado: "activo"
          },
          {
            nombre: "Rockefeller verde", sobreprecio: 20, origen: "Clásico americano",
            descripcion: "Espinaca, hinojo, Pernod y pan molido dorado; cremosa, herbal y gratinada al momento",
            estado: "activo"
          },
          {
            nombre: "Ostra zarandeada", sobreprecio: 17, origen: "Pacífico mexicano",
            descripcion: "Asada a la brasa con adobo zarandeado, mantequilla de ajo y cítricos; intensa, ahumada y jugosa",
            estado: "activo"
          },
          {
            nombre: "Ostra al escabeche", sobreprecio: 13, origen: "España",
            descripcion: "Escabeche templado de pimentón, laurel, vinagre y aceite de oliva, sobre la concha recién abierta",
            estado: "activo"
          },
          {
            nombre: "Agregar caviar", sobreprecio: "Según selección",
            descripcion: "Caviar servido sobre cualquier ostra, almeja o preparación de la barra; suplemento según variedad y gramaje",
            estado: "activo"
          }
        ]
      }
    },

    /* ====================================================================
       SECCIONES FUTURAS — creadas desde el día uno.
       Activar = pegar sus `grupos`/`items` y cambiar `estado` a "activo".
       ==================================================================== */

    {
      id: "especiales-de-la-casa",
      nombre: "Especiales de la Casa",
      subtitulo: null,
      estado: "oculto",
      dias_visibles: null,
      grupos: []
    },
    {
      id: "barra-fria",
      nombre: "Barra Fría",
      subtitulo: null,
      estado: "oculto",
      dias_visibles: null,
      grupos: []
    },
    {
      id: "barra-caliente",
      nombre: "Barra Caliente",
      subtitulo: null,
      estado: "oculto",
      dias_visibles: null,
      grupos: []
    },
    {
      id: "club-sandwiches",
      nombre: "Club Sandwiches",
      subtitulo: null,
      estado: "oculto",
      dias_visibles: null,
      grupos: []
    },
    {
      id: "platos-para-botanear",
      nombre: "Platos para Botanear",
      subtitulo: null,
      estado: "oculto",
      dias_visibles: null,
      grupos: []
    },
    {
      id: "especial-de-sabado",
      nombre: "Especial de Sábado",
      subtitulo: null,
      estado: "activo",
      dias_visibles: [6],   // solo visible los sábados cuando esté activa
      /* Contenido tomado tal cual de la media carta impresa (sin precios). */
      grupos: [
        {
          nombre: "Ostiones",
          estilo: "lista",   // renglones centrados y espaciados, como la carta
          items: [
            { nombre: "Aguachile verde", precio: null, estado: "activo" },
            { nombre: "Maracuyá",        precio: null, estado: "activo" },
            { nombre: "Habanero",        precio: null, estado: "activo" },
            { nombre: "Mignonette",      precio: null, estado: "activo" },
            { nombre: "Rasurado",        precio: null, estado: "activo" },
            { nombre: "Natural",         precio: null, estado: "activo" }
          ]
        },
        {
          nombre: null,
          centrado: true,
          items: [
            { nombre: "Shot de camarón con ostion",   precio: null, estado: "activo" },
            { nombre: "Camarones ajillo agridulce",   precio: null, estado: "activo" },
            { nombre: "Crudo de kampachi",            precio: null, estado: "activo" },
            { nombre: "Crudo de callo",               precio: null, estado: "activo" },
            { nombre: "Taco de jaiba",                precio: null, estado: "activo" }
          ]
        }
      ]
    },
    {
      id: "especial-de-domingo",
      nombre: "Especial de Domingo",
      subtitulo: null,
      estado: "oculto",
      dias_visibles: [0],   // solo visible los domingos cuando esté activa
      grupos: []
    },
    {
      id: "para-terminar",
      nombre: "Para Terminar",
      subtitulo: "Postres",
      estado: "oculto",
      dias_visibles: null,
      grupos: []
    }
  ]
};

/* Exponer para navegador y (opcionalmente) Node/pruebas. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { MENU };
}
