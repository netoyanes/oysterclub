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
           cadena libre ("Según selección"). Para add-ons se usa `sobreprecio`.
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
     `siempre_visible`: true = se muestra aunque esté fuera de horario
              (útil para anunciar el Happy Hour todo el día). Si es false,
              solo aparece dentro de la franja horaria configurada.
     ------------------------------------------------------------------------ */
  banners: [
    {
      id: "happy-hour-ostiones",
      titulo: "HAPPY HOUR DE OSTIONES",
      texto: "Todos los días · 1 PM a 6 PM · Ostiones al natural $30 pza",
      dias: [],                 // todos los días
      hora_inicio: "13:00",
      hora_fin: "18:00",
      siempre_visible: true,    // se anuncia todo el día durante el soft opening
      estado: "activo"
    }
  ],

  /* --------------------------------------------------------------------------
     SECCIONES
     ------------------------------------------------------------------------
     Cada sección: { id, nombre, subtitulo, estado, dias_visibles?, grupos,
                     addons?, notas? }

     `dias_visibles`: (opcional) arreglo de días [0..6] en los que la sección
        puede mostrarse. Fuera de esos días queda oculta aunque su estado sea
        "activo". Se usa para ESPECIAL DE SÁBADO / DOMINGO. null = sin restricción.

     Esquema de cada ítem:
       { nombre, descripcion, precio, unidad, volumen_ml, origen,
         etiquetas: [ "crudo" | "para compartir" | "picante" | "sin alcohol" ],
         estado }
     ------------------------------------------------------------------------ */
  secciones: [

    /* ====================================================================
       BEBIDAS  (activa)
       ==================================================================== */
    {
      id: "bebidas",
      nombre: "Bebidas",
      subtitulo: null,
      estado: "activo",
      dias_visibles: null,
      grupos: [

        /* --- DESTILADOS (por copeo) --------------------------------- */
        {
          nombre: "Destilados",
          nota: "Precio por copeo.",
          subgrupos: [
            {
              nombre: "Mezcal",
              items: [
                { nombre: "400 Conejos Espadín", precio: 220, unidad: "copa", estado: "activo" },
                { nombre: "Amarás Espadín",       precio: 260, unidad: "copa", estado: "activo" },
                { nombre: "Montelobos",           precio: 260, unidad: "copa", estado: "activo" },
                { nombre: "Ojo de Tigre",         precio: 230, unidad: "copa", estado: "activo" }
              ]
            },
            {
              nombre: "Tequila",
              items: [
                { nombre: "Dobel Diamante",    precio: 220, unidad: "copa", estado: "activo" },
                { nombre: "Don Julio 70",      precio: 270, unidad: "copa", estado: "activo" },
                { nombre: "7 Leguas Blanco",   precio: 190, unidad: "copa", estado: "activo" },
                { nombre: "7 Leguas Reposado", precio: 210, unidad: "copa", estado: "activo" }
              ]
            },
            {
              nombre: "Ron",
              items: [
                { nombre: "Bacardí Blanco",     precio: 160, unidad: "copa", estado: "activo" },
                { nombre: "Matusalem Platino",  precio: 170, unidad: "copa", estado: "activo" },
                { nombre: "Havana 7",           precio: 190, unidad: "copa", estado: "activo" },
                { nombre: "Zacapa 23",          precio: 210, unidad: "copa", estado: "activo" }
              ]
            },
            {
              nombre: "Ginebra",
              items: [
                { nombre: "Bombay Sapphire",       precio: 190, unidad: "copa", estado: "activo" },
                { nombre: "Tanqueray London Dry",  precio: 210, unidad: "copa", estado: "activo" },
                { nombre: "Hendrick's",            precio: 240, unidad: "copa", estado: "activo" }
              ]
            },
            {
              nombre: "Whisky",
              items: [
                { nombre: "Black Label",     precio: 230, unidad: "copa", estado: "activo" },
                { nombre: "Bulleit",         precio: 200, unidad: "copa", estado: "activo" },
                { nombre: "Jack Daniel's",   precio: 210, unidad: "copa", estado: "activo" },
                { nombre: "Chivas 12",       precio: 230, unidad: "copa", estado: "activo" }
              ]
            },
            {
              nombre: "Vodka",
              items: [
                { nombre: "Stolichnaya",  precio: 170, unidad: "copa", estado: "activo" },
                { nombre: "Grey Goose",   precio: 220, unidad: "copa", estado: "activo" }
              ]
            }
          ]
        },

        /* --- LICORES (por copeo) ------------------------------------ */
        {
          nombre: "Licores",
          nota: "Precio por copeo.",
          items: [
            { nombre: "Fernet Branca",  precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Licor 43",       precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Bailey's",       precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Sambuca Negro",  precio: 180, unidad: "copa", estado: "activo" },
            { nombre: "Strega",         precio: 190, unidad: "copa", estado: "activo" },
            { nombre: "Campari",        precio: 170, unidad: "copa", estado: "activo" },
            { nombre: "Aperol",         precio: 170, unidad: "copa", estado: "activo" }
          ]
        },

        /* --- CERVEZAS (355 ml) -------------------------------------- */
        {
          nombre: "Cervezas",
          items: [
            { nombre: "Modelo Especial", precio: 120, volumen_ml: 355, estado: "activo" },
            { nombre: "Negra Modelo",    precio: 120, volumen_ml: 355, estado: "activo" },
            { nombre: "Corona",          precio: 110, volumen_ml: 355, estado: "activo" },
            { nombre: "Victoria",        precio: 110, volumen_ml: 355, estado: "activo" },
            { nombre: "Pacífico",        precio: 110, volumen_ml: 355, estado: "activo" }
          ]
        },

        /* --- SPRITZ ------------------------------------------------- */
        {
          nombre: "Spritz",
          items: [
            { nombre: "St. Germain Spritz", precio: 280, volumen_ml: 160, descripcion: "Licor St. Germain, prosecco y soda", estado: "activo" },
            { nombre: "Aperol Spritz",      precio: 260, volumen_ml: 160, descripcion: "Licor Aperol, prosecco y soda", estado: "activo" },
            { nombre: "Mezcal Spritz",      precio: 260, volumen_ml: 160, descripcion: "Mezcal, syrup de toronja, prosecco y soda", estado: "activo" }
          ]
        },

        /* --- COCTELERÍA CLÁSICA ------------------------------------- */
        {
          nombre: "Coctelería clásica",
          items: [
            { nombre: "Mezcalita Clásica",    precio: 240, volumen_ml: 110, estado: "activo" },
            { nombre: "Mezcalita Black",      precio: 240, volumen_ml: 110, estado: "activo" },
            { nombre: "Mezcalitas Sabores",   precio: 240, volumen_ml: 110, descripcion: "Maracuyá, jamaica, pepino, toronja, tamarindo", estado: "activo" },
            { nombre: "Margarita Clásica",    precio: 230, volumen_ml: 110, descripcion: "Tequileño Blanco", estado: "activo" },
            { nombre: "Margaritas Sabores",   precio: 230, volumen_ml: 110, descripcion: "Maracuyá, jamaica, pepino, toronja, tamarindo", estado: "activo" },
            { nombre: "Cosmopolitan",         precio: 250, volumen_ml: 120, estado: "activo" },
            { nombre: "Martini's",            precio: 270, volumen_ml: 90,  descripcion: "Gin o vodka · sucio o seco", estado: "activo" },
            { nombre: "Espresso Martini",     precio: 260, volumen_ml: 140, estado: "activo" },
            { nombre: "Negroni",              precio: 260, volumen_ml: 90,  estado: "activo" },
            { nombre: "Mezcal Negroni",       precio: 260, volumen_ml: 110, estado: "activo" },
            { nombre: "Old Fashioned",        precio: 260, volumen_ml: 90,  estado: "activo" },
            { nombre: "Carajillo Clásico",    precio: 240, volumen_ml: 90,  estado: "activo" },
            { nombre: "Naked and Famous",     precio: 280, volumen_ml: 120, estado: "activo" }
          ]
        },

        /* --- SIN ALCOHOL -------------------------------------------- */
        {
          nombre: "Sin alcohol",
          items: [
            { nombre: "Lemonade",     precio: 120, descripcion: "Maracuyá / Pepino / Jamaica", etiquetas: ["sin alcohol"], estado: "activo" },
            { nombre: "Agua Mineral", precio: 80,  volumen_ml: 355, etiquetas: ["sin alcohol"], estado: "activo" },
            { nombre: "Refresco",     precio: 80,  volumen_ml: 355, etiquetas: ["sin alcohol"], estado: "activo" },
            { nombre: "Agua Natural", precio: 60,  volumen_ml: 355, etiquetas: ["sin alcohol"], estado: "activo" }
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
       SECCIONES FUTURAS — creadas desde el día uno, en "oculto".
       Activar = pegar sus `grupos`/`items` y cambiar `estado` a "activo".
       Cero cambios de código o diseño.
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
