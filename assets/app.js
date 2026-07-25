/* ============================================================================
   EL OYSTER CLUB · RENDERIZADOR DEL MENÚ
   ----------------------------------------------------------------------------
   Solo presentación. Lee `MENU` (menu-data.js) y construye el DOM.
   No contiene datos de menú ni precios "quemados".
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
    // Restricción por día (Especial de Sábado / Domingo).
    if (Array.isArray(seccion.dias_visibles) && seccion.dias_visibles.length) {
      if (!seccion.dias_visibles.includes(ctx.dia)) return false;
    }
    return true; // "activo" o "proximamente"
  }

  function itemVisible(item) {
    return item.estado !== "oculto";
  }

  function bannerVisible(banner, ctx) {
    if (banner.estado !== "activo") return false;
    if (Array.isArray(banner.dias) && banner.dias.length) {
      if (!banner.dias.includes(ctx.dia)) return false;
    }
    if (banner.siempre_visible) return true;
    const ini = aMinutos(banner.hora_inicio);
    const fin = aMinutos(banner.hora_fin);
    if (ini == null || fin == null) return true; // todo el día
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

  function renderItem(item) {
    const sinPrecio = item.precio == null;
    const li = crear("li", "item" + (sinPrecio ? " item--sinprecio" : ""));

    const encabezado = crear("div", "item__head");
    const nombreWrap = crear("div", "item__nombre-wrap");
    nombreWrap.appendChild(crear("span", "item__nombre", item.nombre));

    const detalle = detalleServicio(item);
    if (detalle) nombreWrap.appendChild(crear("span", "item__detalle", detalle));

    encabezado.appendChild(nombreWrap);

    // Ítems tipo carta impresa (sin precio) no llevan puntos ni importe.
    if (!sinPrecio) {
      encabezado.appendChild(crear("span", "item__puntos"));
      encabezado.appendChild(crear("span", "item__precio", formatearPrecio(item.precio)));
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

  function renderItems(items, claseExtra) {
    const ul = crear("ul", "items" + (claseExtra ? " " + claseExtra : ""));
    items.filter(itemVisible).forEach((it) => ul.appendChild(renderItem(it)));
    return ul;
  }

  function renderGrupo(grupo) {
    const frag = document.createDocumentFragment();

    // Título del grupo (Destilados, Licores, Cervezas...). Opcional.
    if (grupo.nombre) frag.appendChild(crear("h3", "grupo__titulo", grupo.nombre));
    if (grupo.nota) frag.appendChild(crear("p", "grupo__nota", grupo.nota));

    // estilo "lista": renglones centrados y espaciados (carta impresa).
    const claseItems = grupo.estilo === "lista" ? "items--lista" : null;

    if (Array.isArray(grupo.subgrupos) && grupo.subgrupos.length) {
      grupo.subgrupos.forEach((sg) => {
        frag.appendChild(crear("h4", "subgrupo__titulo", sg.nombre));
        frag.appendChild(renderItems(sg.items || [], claseItems));
      });
    } else {
      frag.appendChild(renderItems(grupo.items || [], claseItems));
    }
    return frag;
  }

  function renderAddons(addons) {
    const bloque = crear("div", "addons");
    bloque.appendChild(crear("h3", "grupo__titulo", addons.titulo));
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
      return section; // sin contenido
    }

    if (seccion.subtitulo) {
      head.appendChild(crear("p", "seccion__subtitulo", seccion.subtitulo));
    }
    section.appendChild(head);

    (seccion.grupos || []).forEach((g) => {
      const wrap = crear("div", "grupo" + (g.estilo === "lista" || g.centrado ? " grupo--centrado" : ""));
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
