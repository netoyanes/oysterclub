/* ============================================================================
   EL OYSTER CLUB · RENDERIZADOR DEL MENÚ
   ----------------------------------------------------------------------------
   Solo presentación. Lee `MENU` (menu-data.js) y construye el DOM.
   No contiene datos de menú ni precios "quemados".

   Estilos de grupo (ver menu-data.js):
     "display" -> nombre grande, descripción y precio debajo (carta digital).
     "leader"  -> renglón compacto con línea corrida hasta el precio.
     "lista"   -> renglones espaciados sin precio (carta impresa).
     (defecto) -> renglón clásico: nombre + puntos + precio a la derecha.
   ========================================================================== */

(function () {
  "use strict";

  /* ---- Utilidades ---------------------------------------------------- */

  // Día actual (0=Dom..6=Sáb) y hora "HH:MM". Se puede forzar con
  // ?preview=sabado / ?preview=domingo o ?hora=14:30 para validar horarios.
  function contextoTemporal() {
    const ahora = new Date();
    let dia = ahora.getDay();
    let minutos = ahora.getHours() * 60 + ahora.getMinutes();

    const params = new URLSearchParams(window.location.search);
    const previewDia = params.get("preview");
    if (previewDia === "sabado") dia = 6;
    if (previewDia === "domingo") dia = 0;
    const previewHora = params.get("hora");
    if (previewHora && /^\d{1,2}:\d{2}$/.test(previewHora)) {
      const [h, m] = previewHora.split(":").map(Number);
      minutos = h * 60 + m;
    }
    return { dia, minutos };
  }

  function aMinutos(hhmm) {
    if (!hhmm) return null;
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  // Formatea el precio: número -> "$1,500"; cadena -> tal cual.
  function formatearPrecio(precio) {
    if (typeof precio === "number") {
      return "$" + precio.toLocaleString("es-MX");
    }
    return precio; // "Precio de mercado", "Según selección", etc.
  }

  // Línea de precio de un ítem, con copa si existe: "$1,100 • Copa $220".
  function lineaPrecio(item) {
    let linea = formatearPrecio(item.precio);
    if (item.precio_copa != null) {
      linea += " • Copa " + formatearPrecio(item.precio_copa);
    }
    return linea;
  }

  function formatearSobreprecio(valor) {
    if (typeof valor === "number") return "+$" + valor.toLocaleString("es-MX");
    return valor;
  }

  // Detalle de servicio: volumen y/o unidad (ml, pza, 100 g, copa...).
  function detalleServicio(item) {
    const partes = [];
    if (item.volumen_ml) partes.push(item.volumen_ml + " ml");
    if (item.unidad) partes.push(item.unidad);
    return partes.join(" · ");
  }

  function crear(tag, clase, texto) {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }

  /* ---- Reglas de visibilidad ---------------------------------------- */

  function seccionVisible(seccion, ctx) {
    if (seccion.estado === "oculto") return false;
    if (Array.isArray(seccion.dias_visibles) && seccion.dias_visibles.length) {
      if (!seccion.dias_visibles.includes(ctx.dia)) return false;
    }
    return true; // "activo" o "proximamente"
  }

  function itemVisible(item) {
    return item.estado !== "oculto";
  }

  function grupoVisible(grupo) {
    const propios = (grupo.items || []).filter(itemVisible).length > 0;
    const enSubgrupos = (grupo.subgrupos || []).some(
      (sg) => (sg.items || []).filter(itemVisible).length > 0
    );
    return propios || enSubgrupos || grupo.nota_pie != null;
  }

  function bannerVisible(banner, ctx) {
    if (banner.estado !== "activo") return false;
    if (Array.isArray(banner.dias) && banner.dias.length) {
      if (!banner.dias.includes(ctx.dia)) return false;
    }
    if (banner.siempre_visible) return true;
    const ini = aMinutos(banner.hora_inicio);
    const fin = aMinutos(banner.hora_fin);
    if (ini == null || fin == null) return true;
    return ctx.minutos >= ini && ctx.minutos < fin;
  }

  /* ---- Construcción de componentes ---------------------------------- */

  function renderEtiquetas(etiquetas) {
    const cont = crear("div", "etiquetas");
    (etiquetas || []).forEach((e) => {
      cont.appendChild(crear("span", "etiqueta etiqueta--" + e.replace(/\s+/g, "-"), e));
    });
    return cont;
  }

  // Estilo "display": nombre grande, descripción y precio debajo.
  function renderItemDisplay(item) {
    const li = crear("li", "item item--display");
    li.appendChild(crear("span", "display__nombre", item.nombre));
    if (item.descripcion) li.appendChild(crear("p", "display__desc", item.descripcion));
    if (item.precio != null) li.appendChild(crear("span", "display__precio", lineaPrecio(item)));
    return li;
  }

  // Estilo "leader": renglón compacto con línea corrida hasta el precio.
  function renderItemLeader(item) {
    const li = crear("li", "item item--leader");
    li.appendChild(crear("span", "leader__nombre", item.nombre));
    li.appendChild(crear("span", "leader__linea"));
    if (item.precio != null) li.appendChild(crear("span", "leader__precio", lineaPrecio(item)));
    return li;
  }

  // Renglón clásico: nombre + puntos + precio a la derecha (secciones de comida).
  function renderItemClasico(item) {
    const sinPrecio = item.precio == null;
    const li = crear("li", "item" + (sinPrecio ? " item--sinprecio" : ""));

    const encabezado = crear("div", "item__head");
    const nombreWrap = crear("div", "item__nombre-wrap");
    nombreWrap.appendChild(crear("span", "item__nombre", item.nombre));

    const detalle = detalleServicio(item);
    if (detalle) nombreWrap.appendChild(crear("span", "item__detalle", detalle));

    encabezado.appendChild(nombreWrap);

    if (!sinPrecio) {
      encabezado.appendChild(crear("span", "item__puntos"));
      encabezado.appendChild(crear("span", "item__precio", lineaPrecio(item)));
    }
    li.appendChild(encabezado);

    if (item.descripcion) {
      li.appendChild(crear("p", "item__desc", item.descripcion));
    }

    const pie = crear("div", "item__pie");
    if (item.origen) pie.appendChild(crear("span", "item__origen", item.origen));
    if (item.etiquetas && item.etiquetas.length) pie.appendChild(renderEtiquetas(item.etiquetas));
    if (pie.childNodes.length) li.appendChild(pie);

    return li;
  }

  function renderItem(item, estilo) {
    if (estilo === "display") return renderItemDisplay(item);
    if (estilo === "leader") return renderItemLeader(item);
    return renderItemClasico(item); // "lista" usa el clásico sin precio + CSS
  }

  function renderAddon(addon) {
    const li = crear("li", "item item--addon");

    const encabezado = crear("div", "item__head");
    const nombreWrap = crear("div", "item__nombre-wrap");
    nombreWrap.appendChild(crear("span", "item__nombre", addon.nombre));
    encabezado.appendChild(nombreWrap);
    encabezado.appendChild(crear("span", "item__puntos"));
    encabezado.appendChild(crear("span", "item__precio item__precio--addon", formatearSobreprecio(addon.sobreprecio)));
    li.appendChild(encabezado);

    if (addon.descripcion) li.appendChild(crear("p", "item__desc", addon.descripcion));

    const pie = crear("div", "item__pie");
    if (addon.origen) pie.appendChild(crear("span", "item__origen", addon.origen));
    if (addon.etiquetas && addon.etiquetas.length) pie.appendChild(renderEtiquetas(addon.etiquetas));
    if (pie.childNodes.length) li.appendChild(pie);

    return li;
  }

  function renderItems(items, estilo) {
    const clase = "items" + (estilo === "lista" ? " items--lista" : "");
    const ul = crear("ul", clase);
    items.filter(itemVisible).forEach((it) => ul.appendChild(renderItem(it, estilo)));
    return ul;
  }

  function claseAlineacion(alineacion) {
    if (alineacion === "derecha") return "grupo--der";
    if (alineacion === "alternada") return "grupo--alt";
    if (alineacion === "izquierda") return "grupo--izq";
    return "";
  }

  function claseAlineacionTitulo(grupo) {
    const a = grupo.alineacion_titulo || "centro";
    return "titulo--" + (a === "izquierda" ? "izq" : a === "derecha" ? "der" : "centro");
  }

  function renderGrupo(grupo) {
    const frag = document.createDocumentFragment();

    if (grupo.nombre) {
      const esEtiqueta = grupo.titulo_estilo === "etiqueta";
      const clase = (esEtiqueta ? "grupo__etiqueta" : "grupo__titulo") + " " + claseAlineacionTitulo(grupo);
      frag.appendChild(crear("h3", clase, grupo.nombre));
    }
    if (grupo.nota) frag.appendChild(crear("p", "grupo__nota", grupo.nota));

    if (Array.isArray(grupo.subgrupos) && grupo.subgrupos.length) {
      grupo.subgrupos.forEach((sg) => {
        frag.appendChild(crear("h4", "subgrupo__titulo", sg.nombre));
        frag.appendChild(renderItems(sg.items || [], grupo.estilo));
      });
    } else {
      frag.appendChild(renderItems(grupo.items || [], grupo.estilo));
    }

    // Cierre del grupo (p. ej. "Acompañados de tres piezas de ostion · $330").
    if (grupo.nota_pie || grupo.precio != null) {
      const cierre = crear("div", "grupo__cierre");
      if (grupo.nota_pie) cierre.appendChild(crear("p", "grupo__cierre-nota", grupo.nota_pie));
      if (grupo.precio != null) cierre.appendChild(crear("p", "grupo__cierre-precio", formatearPrecio(grupo.precio)));
      frag.appendChild(cierre);
    }
    return frag;
  }

  function renderAddons(addons) {
    const bloque = crear("div", "addons");
    bloque.appendChild(crear("h3", "grupo__titulo titulo--izq", addons.titulo));
    if (addons.nota) bloque.appendChild(crear("p", "grupo__nota grupo__nota--destacada", addons.nota));
    const ul = crear("ul", "items");
    (addons.items || []).filter(itemVisible).forEach((a) => ul.appendChild(renderAddon(a)));
    bloque.appendChild(ul);
    return bloque;
  }

  function renderSeccion(seccion) {
    const section = crear("section", "seccion");
    section.id = "sec-" + seccion.id;

    const head = crear("div", "seccion__head");
    const h2 = crear("h2", "seccion__titulo", seccion.nombre);
    head.appendChild(h2);

    if (seccion.estado === "proximamente") {
      head.appendChild(crear("span", "badge-proximamente", "Próximamente"));
      section.appendChild(head);
      return section;
    }

    if (seccion.subtitulo) {
      head.appendChild(crear("p", "seccion__subtitulo", seccion.subtitulo));
    }
    section.appendChild(head);

    (seccion.grupos || []).filter(grupoVisible).forEach((g) => {
      const centrado = (g.estilo === "lista" && !g.alineacion) || g.centrado;
      const clases = ["grupo", claseAlineacion(g.alineacion), centrado ? "grupo--centrado" : ""]
        .filter(Boolean).join(" ");
      const wrap = crear("div", clases);
      wrap.appendChild(renderGrupo(g));
      section.appendChild(wrap);
    });

    if (seccion.addons) {
      const wrap = crear("div", "grupo");
      wrap.appendChild(renderAddons(seccion.addons));
      section.appendChild(wrap);
    }

    return section;
  }

  function renderNav(secciones) {
    const nav = document.getElementById("nav");
    nav.innerHTML = "";
    secciones.forEach((sec) => {
      const a = crear("a", "nav__link", sec.nombre);
      a.href = "#sec-" + sec.id;
      if (sec.estado === "proximamente") a.classList.add("nav__link--proximamente");
      nav.appendChild(a);
    });
    activarScrollSpy(nav);
  }

  function activarScrollSpy(nav) {
    const enlaces = Array.from(nav.querySelectorAll(".nav__link"));
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            enlaces.forEach((a) =>
              a.classList.toggle("nav__link--activo", a.getAttribute("href") === "#" + id)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    document.querySelectorAll(".seccion").forEach((s) => observador.observe(s));
  }

  /* ---- Cabecera, banners y pie -------------------------------------- */

  function renderCabecera(r) {
    // El logotipo (#marca) es una imagen estática; no se sobrescribe.
    document.getElementById("lema").textContent = r.lema;
    document.getElementById("costas").textContent = r.costas.join(" · ");
  }

  function renderBanners(banners, ctx) {
    const cont = document.getElementById("banners");
    cont.innerHTML = "";
    banners.filter((b) => bannerVisible(b, ctx)).forEach((b) => {
      const div = crear("div", "banner");
      div.appendChild(crear("span", "banner__titulo", b.titulo));
      div.appendChild(crear("span", "banner__texto", b.texto));
      cont.appendChild(div);
    });
  }

  function renderPie(r) {
    document.getElementById("aviso-legal").textContent = r.aviso_legal;
  }

  /* ---- Arranque ------------------------------------------------------ */

  function init() {
    if (typeof MENU === "undefined") {
      console.error("No se encontró MENU (menu-data.js).");
      return;
    }
    const ctx = contextoTemporal();

    renderCabecera(MENU.restaurante);
    renderBanners(MENU.banners || [], ctx);

    const visibles = MENU.secciones.filter((s) => seccionVisible(s, ctx));
    renderNav(visibles);

    const main = document.getElementById("menu");
    main.innerHTML = "";
    visibles.forEach((s) => main.appendChild(renderSeccion(s)));

    renderPie(MENU.restaurante);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
