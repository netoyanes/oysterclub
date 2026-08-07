# EL OYSTER CLUB · Menú en línea

Menú digital **mobile-first** de El Oyster Club, marisquería de tres costas
(Atlántico europeo · Mar de Cortés · Pacífico californiano). Pensado para
escanearse por código QR en mesa.

Arquitectura **modular y desplegable por etapas**: los datos viven separados de
la presentación, así que activar una sección nueva es cambiar un `estado` o
pegar datos — sin tocar el diseño.

## Estructura del proyecto

```
index.html            Estructura de la página (sin datos de menú).
assets/menu-data.js   ÚNICA FUENTE DE VERDAD. Todo el menú vive aquí.
assets/app.js         Renderizador. Lee los datos y construye la página.
assets/styles.css     Estilos (carta digital: azul cielo #8bb8e6, tinta #231f20).
assets/logo.svg       Logotipo vectorial (extraído de la carta impresa).
assets/favicon.svg    La "O" en espiral del logotipo.
assets/fonts.css      @font-face de las fuentes auto-hospedadas.
assets/fonts/         Oswald · Cutive Mono · Cormorant · Inter (woff2, latin).
```

> **Regla de oro:** nunca escribas precios ni platillos en el HTML. Todo cambio
> de contenido se hace en `assets/menu-data.js`.

## Cómo ver el menú

Abre `index.html` en un navegador (o sírvelo con cualquier servidor estático,
p. ej. `python3 -m http.server`). No requiere build ni dependencias.

## Despliegue en Vercel

Sitio 100 % estático: no hay build ni variables de entorno. Al conectar el repo,
Vercel detecta "Other" y sirve `index.html` desde la raíz.

- **Framework Preset:** Other · **Build Command:** (vacío) · **Output Directory:** `.`
- `vercel.json` fuerza `Cache-Control: must-revalidate`, así que cuando el
  operador edita un precio en `assets/menu-data.js` y hace push, el cambio se ve
  al recargar (sin caché pegajoso).
- Cada push a la rama de producción despliega automáticamente; cada PR genera un
  *Preview Deployment* con su propia URL para validar antes de mergear.

### Vista previa de horarios y días (para validar sin esperar)

- `index.html?preview=sabado` — simula que hoy es sábado (Especial de Sábado).
- `index.html?preview=domingo` — simula que hoy es domingo (Especial de Domingo).
- `index.html?hora=14:30` — simula esa hora (útil para banners por horario).

## Modelo de datos

### Estados (`estado`) — aplican a secciones e ítems

| Estado         | Efecto                                                        |
|----------------|--------------------------------------------------------------|
| `activo`       | Se muestra al público.                                       |
| `proximamente` | Muestra el nombre de la sección + etiqueta "Próximamente".   |
| `oculto`       | No se renderiza en absoluto (los datos se conservan).        |

### Esquema de un ítem

```js
{
  nombre: "…",
  descripcion: "…",           // opcional
  precio: 220,                // número, o "Precio de mercado", o "Según selección"
  unidad: "copa",             // copa | pieza/pza | 100 g | platillo
  volumen_ml: 160,            // opcional (cocteles, cervezas)
  origen: "Mar de Cortés",    // opcional
  etiquetas: ["crudo"],       // crudo | para compartir | picante | sin alcohol
  estado: "activo"
}
```

### Add-ons (preparaciones para conchas)

Modificadores con **sobreprecio** que se suman al costo de cada concha. Viven en
`seccion.addons.items` con el campo `sobreprecio` (número → `+$X`, o cadena como
`"Según selección"`).

### Banners programables

En `MENU.banners`. Se controlan por día (`dias`: `0`=Dom … `6`=Sáb; `[]`=todos)
y por horario (`hora_inicio` / `hora_fin`, formato `"HH:MM"`). Si
`siempre_visible` es `true`, el banner se anuncia todo el día aunque esté fuera
de la franja.

### Secciones programables por día

Una sección con `dias_visibles` (p. ej. `[6]` para sábado, `[0]` para domingo)
solo aparece esos días, aun estando `activo`. Así funcionan **Especial de
Sábado** y **Especial de Domingo**.

## Flujo de actualización (protocolo del operador)

1. **Activar una sección** → cambia su `estado` a `"activo"`.
2. **Agregar platillos** → pega los ítems en `grupos[].items` respetando el esquema.
3. **Cambiar un precio** → modifica solo el valor `precio` del ítem.
4. **Ocultar algo un fin de semana** → cambia su `estado` a `"oculto"` (nunca
   borres datos; ocultar ≠ eliminar).
5. Antes de publicar, revisa el **resumen de cambios**.
6. Nunca inventes platillos, precios, descripciones ni orígenes.

## Estado actual (Etapa 1 · soft opening)

- **Activas:** `Bebidas`, `La Barra de Conchas` (menú corto: ostión, almeja,
  callo de hacha + preparaciones) y `Especial de Sábado` (solo visible los
  sábados; contenido tomado tal cual de la media carta impresa, sin precios).
- **Banners activos:** Happy Hour 2x1 en Martinis & Oyster Marys (3–6 PM) y
  Happy Hour de ostiones (1–6 PM).
- **Ocultas (listas para activar):** Especiales de la Casa, Barra Fría, Barra
  Caliente, Club Sandwiches, Platos para Botanear, Especial de Domingo,
  Para Terminar.

### Ítems sin precio

`precio: null` es válido: el ítem se muestra centrado, sin puntos ni importe
(estilo carta impresa). Se usa en el Especial de Sábado porque la carta física
no publica precios. Un grupo con `estilo: "lista"` se renderiza como renglones
espaciados y centrados (p. ej. las preparaciones de ostiones del especial).

### Estilos de presentación por grupo (diseño "carta digital")

- `estilo: "display"` — nombre grande condensado con descripción y precio
  debajo (coctelería, destilados, vinos). `precio_copa` agrega "• Copa $X".
- `estilo: "leader"` — renglón compacto con línea corrida hasta el precio
  (cerveza, sin alcohol, café).
- `estilo: "lista"` — renglones espaciados sin precio (Oyster Shots, especiales).
- `alineacion`: `"izquierda"` / `"derecha"` / `"alternada"` (vinos) y
  `alineacion_titulo` controlan la maqueta como en el PDF de bebidas.
- El grupo "Fuera de carta" de Bebidas guarda ítems retirados en `oculto`
  (nunca se borra nada).
