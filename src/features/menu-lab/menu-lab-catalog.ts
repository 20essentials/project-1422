import type { AstroComponentFactory } from "astro/runtime/server/index.js";

import MenuV01 from "@/features/menu-lab/variations/menu-v01-solo-simbolo.astro";
import MenuV02 from "@/features/menu-lab/variations/menu-v02-solo-testo.astro";
import MenuV03 from "@/features/menu-lab/variations/menu-v03-monogramma-orbitale.astro";
import MenuV04 from "@/features/menu-lab/variations/menu-v04-lockup-apilado.astro";
import MenuV05 from "@/features/menu-lab/variations/menu-v05-orbita-geometrica-editorial.astro";
import MenuV06 from "@/features/menu-lab/variations/menu-v06-constelacion-orbital.astro";
import MenuV07 from "@/features/menu-lab/variations/menu-v07-simetrico-partido.astro";
import MenuV08 from "@/features/menu-lab/variations/menu-v08-cohete-vectorial.astro";
import MenuV09 from "@/features/menu-lab/variations/menu-v09-trayectoria-flotante.astro";
import MenuV10 from "@/features/menu-lab/variations/menu-v10-eclipse-solar.astro";
import MenuV11 from "@/features/menu-lab/variations/menu-v11-cuadrado-orbital.astro";
import MenuV12 from "@/features/menu-lab/variations/menu-v12-orbitas-entrelazadas.astro";
import MenuV13 from "@/features/menu-lab/variations/menu-v13-compas-orbital.astro";
import MenuV14 from "@/features/menu-lab/variations/menu-v14-planeta-rayado-invertido.astro";
import MenuV15 from "@/features/menu-lab/variations/menu-v15-minimo-radical.astro";
import MenuV16 from "@/features/menu-lab/variations/menu-v16-spotlight-orbital.astro";
import MenuV17 from "@/features/menu-lab/variations/menu-v17-ultra-estrecho-3-anchors.astro";
import MenuV18 from "@/features/menu-lab/variations/menu-v18-max-content-7-anchors.astro";
import MenuV19 from "@/features/menu-lab/variations/menu-v19-esquinas-rectas-7-anchors.astro";
import MenuV20 from "@/features/menu-lab/variations/menu-v20-radio-asimetrico-3-anchors.astro";
import MenuV21 from "@/features/menu-lab/variations/menu-v21-squircle-5-anchors.astro";
import MenuV22 from "@/features/menu-lab/variations/menu-v22-doble-borde-3-anchors.astro";
import MenuV23 from "@/features/menu-lab/variations/menu-v23-borde-discontinuo-7-anchors.astro";
import MenuV24 from "@/features/menu-lab/variations/menu-v24-compacto-extremo-7-anchors.astro";
import MenuV25 from "@/features/menu-lab/variations/menu-v25-solo-lineas-arriba-abajo-7-anchors.astro";
import MenuV26 from "@/features/menu-lab/variations/menu-v26-scoop-blanco-3-anchors.astro";
import MenuV27 from "@/features/menu-lab/variations/menu-v27-isla-flotante-centrada-3-anchors.astro";
import MenuV28 from "@/features/menu-lab/variations/menu-v28-isla-max-content-7-anchors.astro";
import MenuV29 from "@/features/menu-lab/variations/menu-v29-tab-follow-3-anchors.astro";
import MenuV30 from "@/features/menu-lab/variations/menu-v30-tab-follow-7-anchors.astro";
import MenuV31 from "@/features/menu-lab/variations/menu-v31-tab-follow-squircle.astro";
import MenuV32 from "@/features/menu-lab/variations/menu-v32-border-shape-chevron.astro";
import MenuV33 from "@/features/menu-lab/variations/menu-v33-gap-rules-dock.astro";
import MenuV34 from "@/features/menu-lab/variations/menu-v34-random-constelacion.astro";
import MenuV35 from "@/features/menu-lab/variations/menu-v35-contrast-color-adaptativo.astro";
import MenuV36 from "@/features/menu-lab/variations/menu-v36-text-fit-editorial.astro";
import MenuV37 from "@/features/menu-lab/variations/menu-v37-focusgroup-balance.astro";
import MenuV38 from "@/features/menu-lab/variations/menu-v38-anchor-transform.astro";
import MenuV39 from "@/features/menu-lab/variations/menu-v39-carousel-scroll-marker.astro";
import MenuV40 from "@/features/menu-lab/variations/menu-v40-hidey-bar.astro";
import MenuV41 from "@/features/menu-lab/variations/menu-v41-halo-conico.astro";
import MenuV42 from "@/features/menu-lab/variations/menu-v42-container-adaptable.astro";
import MenuV43 from "@/features/menu-lab/variations/menu-v43-radiogroup.astro";
import MenuV44 from "@/features/menu-lab/variations/menu-v44-column-wrap.astro";
import MenuV45 from "@/features/menu-lab/variations/menu-v45-light-dark.astro";
import MenuV46 from "@/features/menu-lab/variations/menu-v46-scroll-triggered.astro";
import MenuV47 from "@/features/menu-lab/variations/menu-v47-border-shape-tabs.astro";
import MenuV48 from "@/features/menu-lab/variations/menu-v48-border-shape-sellos.astro";
import MenuV49 from "@/features/menu-lab/variations/menu-v49-border-shape-anillo.astro";
import MenuV50 from "@/features/menu-lab/variations/menu-v50-border-shape-tickets.astro";
import MenuV51 from "@/features/menu-lab/variations/menu-v51-border-shape-ondas.astro";
import MenuV52 from "@/features/menu-lab/variations/menu-v52-border-shape-morph.astro";
import MenuV53 from "@/features/menu-lab/variations/menu-v53-follow-sellos.astro";
import MenuV54 from "@/features/menu-lab/variations/menu-v54-follow-tickets.astro";
import MenuV55 from "@/features/menu-lab/variations/menu-v55-follow-ondas.astro";
import MenuV56 from "@/features/menu-lab/variations/menu-v56-follow-corner-shape.astro";
import MenuV57 from "@/features/menu-lab/variations/menu-v57-follow-vertical.astro";
import MenuV58 from "@/features/menu-lab/variations/menu-v58-follow-anillo.astro";
import MenuV59 from "@/features/menu-lab/variations/menu-v59-follow-paralelogramo.astro";
import MenuV60 from "@/features/menu-lab/variations/menu-v60-follow-engranaje.astro";
import MenuV61 from "@/features/menu-lab/variations/menu-v61-follow-hexagonos.astro";
import MenuV62 from "@/features/menu-lab/variations/menu-v62-follow-ondas-encajadas.astro";
import MenuV63 from "@/features/menu-lab/variations/menu-v63-follow-torre-diagonale.astro";
import MenuV64 from "@/features/menu-lab/variations/menu-v64-follow-panal-hexagono.astro";
import MenuV65 from "@/features/menu-lab/variations/menu-v65-follow-panal-filas.astro";
import MenuV66 from "@/features/menu-lab/variations/menu-v66-follow-hexagono-triangulos.astro";
import MenuV67 from "@/features/menu-lab/variations/menu-v67-apple-liquid-glass.astro";
import MenuV68 from "@/features/menu-lab/variations/menu-v68-liquid-glass-dock.astro";
import MenuV69 from "@/features/menu-lab/variations/menu-v69-frosted-glass-pill.astro";
import MenuV70 from "@/features/menu-lab/variations/menu-v70-glass-bevel.astro";
import MenuV71 from "@/features/menu-lab/variations/menu-v71-aurora-glass.astro";
import MenuV72 from "@/features/menu-lab/variations/menu-v72-grain-glass.astro";
import MenuV73 from "@/features/menu-lab/variations/menu-v73-nested-glass-rings.astro";
import MenuV74 from "@/features/menu-lab/variations/menu-v74-prism-glass.astro";
import MenuV75 from "@/features/menu-lab/variations/menu-v75-glass-elevation.astro";
import MenuV76 from "@/features/menu-lab/variations/menu-v76-frosted-rail.astro";
import MenuV77 from "@/features/menu-lab/variations/menu-v77-dotted-pill.astro";
import MenuV78 from "@/features/menu-lab/variations/menu-v78-dashed-capsule.astro";
import MenuV79 from "@/features/menu-lab/variations/menu-v79-marching-ants.astro";
import MenuV80 from "@/features/menu-lab/variations/menu-v80-dashed-follow.astro";
import MenuV81 from "@/features/menu-lab/variations/menu-v81-dotted-dividers.astro";
import MenuV82 from "@/features/menu-lab/variations/menu-v82-double-frame.astro";
import MenuV83 from "@/features/menu-lab/variations/menu-v83-stitched-glass.astro";
import MenuV84 from "@/features/menu-lab/variations/menu-v84-dash-dot-rhythm.astro";
import MenuV85 from "@/features/menu-lab/variations/menu-v85-dotted-underline.astro";
import MenuV86 from "@/features/menu-lab/variations/menu-v86-dashed-nodes.astro";
import MenuV87 from "@/features/menu-lab/variations/menu-v87-header-eco-glass.astro";
import MenuV88 from "@/features/menu-lab/variations/menu-v88-header-dashed-cta.astro";
import MenuV89 from "@/features/menu-lab/variations/menu-v89-header-apple-glass.astro";
import MenuV90 from "@/features/menu-lab/variations/menu-v90-header-minimal-cta.astro";
import MenuV91 from "@/features/menu-lab/variations/menu-v91-header-glass-bevel.astro";
import MenuV92 from "@/features/menu-lab/variations/menu-v92-header-aurora-cta.astro";
import MenuV93 from "@/features/menu-lab/variations/menu-v93-header-stitched.astro";
import MenuV94 from "@/features/menu-lab/variations/menu-v94-header-dynamic-shapes.astro";
import MenuV95 from "@/features/menu-lab/variations/menu-v95-header-split-glass.astro";
import MenuV96 from "@/features/menu-lab/variations/menu-v96-header-floating-dock.astro";
import MenuV97 from "@/features/menu-lab/variations/menu-v97-follow-variable-width.astro";
import MenuV98 from "@/features/menu-lab/variations/menu-v98-follow-shape-morph.astro";
import MenuV99 from "@/features/menu-lab/variations/menu-v99-follow-clip-path.astro";
import MenuV100 from "@/features/menu-lab/variations/menu-v100-follow-dashed-shapes.astro";
import MenuV101 from "@/features/menu-lab/variations/menu-v101-follow-glass-shapes.astro";
import MenuV102 from "@/features/menu-lab/variations/menu-v102-follow-rotated-tabs.astro";
import MenuV103 from "@/features/menu-lab/variations/menu-v103-glass-apple-tabs.astro";
import MenuV104 from "@/features/menu-lab/variations/menu-v104-dotted-grid-pill.astro";
import MenuV105 from "@/features/menu-lab/variations/menu-v105-dashed-marching-bar.astro";
import MenuV106 from "@/features/menu-lab/variations/menu-v106-follow-gradient-shapes.astro";
import MenuV107 from "@/features/menu-lab/variations/menu-v107-apple-glass-square.astro";
import MenuV108 from "@/features/menu-lab/variations/menu-v108-square-refraction-slabs.astro";
import MenuV109 from "@/features/menu-lab/variations/menu-v109-glass-clipped-corners.astro";
import MenuV110 from "@/features/menu-lab/variations/menu-v110-glass-tilted-squares.astro";
import MenuV111 from "@/features/menu-lab/variations/menu-v111-glass-hud-brackets.astro";
import MenuV112 from "@/features/menu-lab/variations/menu-v112-glass-sci-fi-bevel.astro";
import MenuV113 from "@/features/menu-lab/variations/menu-v113-glass-rpg-slots.astro";
import MenuV114 from "@/features/menu-lab/variations/menu-v114-glass-blueprint-hud.astro";
import MenuV115 from "@/features/menu-lab/variations/menu-v115-glass-xp-bar.astro";
import MenuV116 from "@/features/menu-lab/variations/menu-v116-glass-living-refract.astro";
import MenuV117 from "@/features/menu-lab/variations/menu-v117-glass-prism-dispersion.astro";
import MenuV118 from "@/features/menu-lab/variations/menu-v118-glass-header-square.astro";
import MenuV119 from "@/features/menu-lab/variations/menu-v119-glass-dotted-stitch.astro";
import MenuV120 from "@/features/menu-lab/variations/menu-v120-glass-hud-crosshair.astro";
import MenuV121 from "@/features/menu-lab/variations/menu-v121-glass-mission-select.astro";
import MenuV122 from "@/features/menu-lab/variations/menu-v122-glass-tactical-grid.astro";

export interface MenuVariation {
  number: string;
  title: string;
  description: string;
  component: AstroComponentFactory;
}

export const MENU_VARIATIONS: MenuVariation[] = [
  {
    number: "V1",
    title: "Solo simbolo",
    description: "\n              Marchio orbitale, nessun testo\n            ",
    component: MenuV01,
  },
  {
    number: "V2",
    title: "Solo testo",
    description: "\n              Wordmark tipografico, nessuna icona\n            ",
    component: MenuV02,
  },
  {
    number: "V3",
    title: "Monogramma orbitale",
    description: "\n              Arco a O + satellite + lockup doppia riga\n            ",
    component: MenuV03,
  },
  {
    number: "V4",
    title: "Lockup apilado",
    description: "\n              Symbol vertical + wordmark en dos líneas, barra plana\n            ",
    component: MenuV04,
  },
  {
    number: "V5",
    title: "Órbita geométrica editorial",
    description: "\n              Órbitas cruzadas + wordmark con registro + menú numerado\n            ",
    component: MenuV05,
  },
  {
    number: "V6",
    title: "Constelación orbital",
    description: "Puntos conectados + menú en tabs",
    component: MenuV06,
  },
  {
    number: "V7",
    title: "Simétrico partido",
    description: "Menú a ambos lados del wordmark centrado",
    component: MenuV07,
  },
  {
    number: "V8",
    title: "Cohete vectorial",
    description: "Glifo cohete + menú con barras + CTA cuadrada",
    component: MenuV08,
  },
  {
    number: "V9",
    title: "Trayectoria flotante",
    description: "Arco orbital + barra glass + cápsula de menú",
    component: MenuV09,
  },
  {
    number: "V10",
    title: "Eclipse solar",
    description: "Círculo eclipse + menú micro con números + línea animada",
    component: MenuV10,
  },
  {
    number: "V11",
    title: "Cuadrado orbital",
    description: "Marca en rectángulo redondeado + menú segmentado",
    component: MenuV11,
  },
  {
    number: "V12",
    title: "Órbitas entrelazadas",
    description: "Doble elipse + wordmark minúscula + subrayado animado",
    component: MenuV12,
  },
  {
    number: "V13",
    title: "Compás orbital",
    description: "Ocho rayos + menú micro con puntos separadores + botón circular",
    component: MenuV13,
  },
  {
    number: "V14",
    title: "Planeta rayado invertido",
    description: "Header blanco sobre fondo oscuro + logo rayado",
    component: MenuV14,
  },
  {
    number: "V15",
    title: "Mínimo radical",
    description: "Solo wordmark minúscula + menú con barras + botón círculo",
    component: MenuV15,
  },
  {
    number: "V16",
    title: "Spotlight orbital",
    description: "Glow follower contenido solo en su card",
    component: MenuV16,
  },
  {
    number: "V17",
    title: "Ultra estrecho · 3 anchors",
    description: "Ancho max-content mínimo + borde pill",
    component: MenuV17,
  },
  {
    number: "V18",
    title: "Max-content · 7 anchors",
    description: "Pill flotante al ancho exacto de sus enlaces",
    component: MenuV18,
  },
  {
    number: "V19",
    title: "Esquinas rectas · 7 anchors",
    description: "Border-radius 0 + divisores verticales",
    component: MenuV19,
  },
  {
    number: "V20",
    title: "Radio asimétrico · 3 anchors",
    description: "Border-radius distinto en cada esquina",
    component: MenuV20,
  },
  {
    number: "V21",
    title: "Squircle · 5 anchors",
    description: "corner-shape: squircle + tipografía espaciada",
    component: MenuV21,
  },
  {
    number: "V22",
    title: "Doble borde · 3 anchors",
    description: "Anillo exterior + pill interior",
    component: MenuV22,
  },
  {
    number: "V23",
    title: "Borde discontinuo · 7 anchors",
    description: "Border dashed + punto activo",
    component: MenuV23,
  },
  {
    number: "V24",
    title: "Compacto extremo · 7 anchors",
    description: "Padding mínimo + gap 2px + texto 10px",
    component: MenuV24,
  },
  {
    number: "V25",
    title: "Solo líneas arriba/abajo · 7 anchors",
    description: "Sin radio ni caja: border-y editorial",
    component: MenuV25,
  },
  {
    number: "V26",
    title: "Scoop blanco · 3 anchors",
    description: "corner-shape: scoop + menú invertido claro",
    component: MenuV26,
  },
  {
    number: "V27",
    title: "Isla flotante centrada · 3 anchors",
    description: "Menú centrado, marca a izquierda y CTA a derecha",
    component: MenuV27,
  },
  {
    number: "V28",
    title: "Isla max-content · 7 anchors",
    description: "Cápsula flotante con sombra + logo orbital + 7 enlaces",
    component: MenuV28,
  },
  {
    number: "V29",
    title: "Tab follow · 3 anchors",
    description: "Indicador deslizante que sigue hover y selección",
    component: MenuV29,
  },
  {
    number: "V30",
    title: "Tab follow · 7 anchors",
    description: "Pill max-content con follower deslizante en 7 controles",
    component: MenuV30,
  },
  {
    number: "V31",
    title: "Tab follow · squircle",
    description: "Follower en squircle + borde suave + 3 controles",
    component: MenuV31,
  },
  {
    number: "V32",
    title: "Chevron · border-shape",
    description: "Contorno de flecha con border-shape: shape() + focusgroup",
    component: MenuV32,
  },
  {
    number: "V33",
    title: "Dock · gap decorations",
    description: "Grid 2x3 con column-rule, row-rule y rule-inset",
    component: MenuV33,
  },
  {
    number: "V34",
    title: "Constelación · random()",
    description: "Inclinaciones y estrellas generadas con random()",
    component: MenuV34,
  },
  {
    number: "V35",
    title: "Adaptativo · contrast-color",
    description: "Acento conmutables + alpha() y contraste automático",
    component: MenuV35,
  },
  {
    number: "V36",
    title: "Editorial · text-fit",
    description: "Palabras estiradas al ancho con text-fit: grow",
    component: MenuV36,
  },
  {
    number: "V37",
    title: "Toolbar · focusgroup + balance",
    description: "Navegación por flechas, flex-wrap: balance y margin-trim",
    component: MenuV37,
  },
  {
    number: "V38",
    title: "Submenú · anchor positioning",
    description: "Popover anclado que sigue el escalado del trigger",
    component: MenuV38,
  },
  {
    number: "V39",
    title: "Carrusel · scroll markers",
    description: "Scroll-snap con ::scroll-marker generados en modo tabs",
    component: MenuV39,
  },
  {
    number: "V40",
    title: "Hidey bar · @scroll-state",
    description: "Dock sticky que se oculta al bajar con scroll-state",
    component: MenuV40,
  },
  {
    number: "V41",
    title: "Halo cónico · @property",
    description: "Borde cónico animado con ángulo registrado",
    component: MenuV41,
  },
  {
    number: "V42",
    title: "Adaptable · @container",
    description: "Stage redimensionable que revela más anclas por ancho",
    component: MenuV42,
  },
  {
    number: "V43",
    title: "Radiogroup · focusgroup",
    description: "Radios declarativos con flechas y corner-shape activo",
    component: MenuV43,
  },
  {
    number: "V44",
    title: "Directorio · column-wrap",
    description: "Columnas que envuelven en filas con column-wrap",
    component: MenuV44,
  },
  {
    number: "V45",
    title: "Día / noche · light-dark()",
    description: "Gradientes duales con light-dark() y color-scheme",
    component: MenuV45,
  },
  {
    number: "V46",
    title: "Entrada · scroll-triggered",
    description: "Animación temporal disparada por timeline-trigger",
    component: MenuV46,
  },
  {
    number: "V47",
    title: "Pestañas · border-shape por ítem",
    description: "Cada botón con contorno de flecha hecho con shape()",
    component: MenuV47,
  },
  {
    number: "V48",
    title: "Sellos · border-shape geométrico",
    description: "Círculo, hexágono, estrella, elipse y rombo por ítem",
    component: MenuV48,
  },
  {
    number: "V49",
    title: "Anillo · border-shape doble",
    description: "Dos formas por botón para un borde de ancho variable",
    component: MenuV49,
  },
  {
    number: "V50",
    title: "Tickets · border-shape con path()",
    description: "Muescas laterales perforadas en cada pestaña",
    component: MenuV50,
  },
  {
    number: "V51",
    title: "Ondas · border-shape con path()",
    description: "Contorno ondulado superior e inferior por ítem",
    component: MenuV51,
  },
  {
    number: "V52",
    title: "Morph · border-shape del indicator",
    description: "El follower adopta la forma del ítem activo",
    component: MenuV52,
  },
  {
    number: "V53",
    title: "Sellos · tab follow geométrico",
    description: "Follower que se transforma en círculo, hexágono o estrella",
    component: MenuV53,
  },
  {
    number: "V54",
    title: "Tickets · tab follow perforado",
    description: "El follower hereda el path() con muescas del ítem",
    component: MenuV54,
  },
  {
    number: "V55",
    title: "Ondas · tab follow fluido",
    description: "Follower con contorno ondulado que muta al pasar",
    component: MenuV55,
  },
  {
    number: "V56",
    title: "Esquinas · tab follow corner-shape",
    description: "Squircle, scoop, notch y bevel en el indicador móvil",
    component: MenuV56,
  },
  {
    number: "V57",
    title: "Vertical · tab follow con formas",
    description: "Follower vertical que cambia de contorno en cada ítem",
    component: MenuV57,
  },
  {
    number: "V58",
    title: "Anillo · tab follow de doble forma",
    description: "Follower con anillo de ancho variable por dos formas",
    component: MenuV58,
  },
  {
    number: "V59",
    title: "Paralelogramos · encaje exacto",
    description: "Ítems inclinados que encajan sin huecos, follower incluido",
    component: MenuV59,
  },
  {
    number: "V60",
    title: "Engranaje · dientes encajados",
    description: "Pestañas con dientes complementarios que se acoplan",
    component: MenuV60,
  },
  {
    number: "V61",
    title: "Hexágonos · fila de panal",
    description: "Hexágonos apoyados arista con arista en una fila",
    component: MenuV61,
  },
  {
    number: "V62",
    title: "Ondas · encaje complementario",
    description: "Curvas opuestas que se acoplan como piezas de puzzle",
    component: MenuV62,
  },
  {
    number: "V63",
    title: "Torre diagonal · apilado exacto",
    description: "Paralelogramos apilados en vertical formando una cinta",
    component: MenuV63,
  },
  {
    number: "V64",
    title: "Panal · gran hexágono de 7 celdas",
    description: "Un hexágono central con seis vecinos, follower 2D",
    component: MenuV64,
  },
  {
    number: "V65",
    title: "Panal · filas escalonadas",
    description: "Tres filas de hexágonos 3-4-3 que forman un bloque",
    component: MenuV65,
  },
  {
    number: "V66",
    title: "Hexágono · seis sectores triangulares",
    description: "Seis triángulos rotados que forman un hexágono y se iluminan",
    component: MenuV66,
  },
  {
    number: "V67",
    title: "Apple · liquid glass",
    description: "Refracción SVG, reflejos apilados y thumb de vidrio móvil",
    component: MenuV67,
  },
  {
    number: "V68",
    title: "Dock · liquid glass refractivo",
    description: "Vidrio sobre bandas de color con feDisplacementMap",
    component: MenuV68,
  },
  {
    number: "V69",
    title: "Frosted · glass pill",
    description: "Glasmorfismo clásico con blur, saturate y borde luminoso",
    component: MenuV69,
  },
  {
    number: "V70",
    title: "Bevel · vidrio grueso",
    description: "Biseles apilados con reflejo superior y sombra interna",
    component: MenuV70,
  },
  {
    number: "V71",
    title: "Aurora · vidrio animado",
    description: "Conic gradient giratorio detrás de una capa esmerilada",
    component: MenuV71,
  },
  {
    number: "V72",
    title: "Grano · glass mate",
    description: "Ruido SVG sobre vidrio esmerilado con blend overlay",
    component: MenuV72,
  },
  {
    number: "V73",
    title: "Anillos · doble vidrio",
    description: "Cáscara exterior punteada y núcleo de vidrio concéntrico",
    component: MenuV73,
  },
  {
    number: "V74",
    title: "Prisma · bordes cromáticos",
    description: "Reflejos cian y magenta en vidrio refractivo",
    component: MenuV74,
  },
  {
    number: "V75",
    title: "Elevación · capas de vidrio",
    description: "Tres planos desplazados con blur progresivo",
    component: MenuV75,
  },
  {
    number: "V76",
    title: "Rail · vidrio con divisores",
    description: "Barra esmerilada con separadores finos entre anclas",
    component: MenuV76,
  },
  {
    number: "V77",
    title: "Píldora · borde punteado",
    description: "Contorno dotted con indicador activo punteado",
    component: MenuV77,
  },
  {
    number: "V78",
    title: "Cápsula · borde discontinuo",
    description: "Contorno dashed grueso con follower a juego",
    component: MenuV78,
  },
  {
    number: "V79",
    title: "Hormigas · dash animado",
    description: "SVG stroke-dashoffset en contorno de píldora",
    component: MenuV79,
  },
  {
    number: "V80",
    title: "Follower · contorno dashed",
    description: "Indicador móvil con borde discontinuo sobre vidrio",
    component: MenuV80,
  },
  {
    number: "V81",
    title: "Divisores · líneas dotted",
    description: "Separadores verticales punteados y pastilla activa",
    component: MenuV81,
  },
  {
    number: "V82",
    title: "Doble marco · dotted + dashed",
    description: "Marco exterior punteado y marco interior discontinuo",
    component: MenuV82,
  },
  {
    number: "V83",
    title: "Costura · vidrio dashed",
    description: "Vidrio esmerilado con puntada discontinua y borde dotted",
    component: MenuV83,
  },
  {
    number: "V84",
    title: "Ritmo · dash-dot",
    description: "Patrón SVG mixto de guiones y puntos sobre la píldora",
    component: MenuV84,
  },
  {
    number: "V85",
    title: "Subrayado · línea dotted",
    description: "Subrayados punteados por ítem con barra activa",
    component: MenuV85,
  },
  {
    number: "V86",
    title: "Nodos · riel dashed",
    description: "Riel discontinuo con nodos circulares de vidrio",
    component: MenuV86,
  },
  {
    number: "V87",
    title: "Header · vetro con CTA",
    description: "Logo a sinistra, nav esmerilada y CTA a la derecha",
    component: MenuV87,
  },
  {
    number: "V88",
    title: "Header · dashed + CTA",
    description: "Barra discontinua con logo, nav y botón de consulta",
    component: MenuV88,
  },
  {
    number: "V89",
    title: "Header · apple liquid glass",
    description: "Cabecera refractiva con logo, nav y CTA de vidrio",
    component: MenuV89,
  },
  {
    number: "V90",
    title: "Header · minimal + CTA",
    description: "Logo, subrayado dotted y CTA outlines como eco-esa",
    component: MenuV90,
  },
  {
    number: "V91",
    title: "Header · bisel de vidrio",
    description: "Bloque grueso con logo, nav en relieve y CTA luminoso",
    component: MenuV91,
  },
  {
    number: "V92",
    title: "Header · aurora + CTA",
    description: "Resplandor animado detrás de nav y CTA translúcido",
    component: MenuV92,
  },
  {
    number: "V93",
    title: "Header · costura dashed",
    description: "Cabecera cosida con borde dotted interior y CTA",
    component: MenuV93,
  },
  {
    number: "V94",
    title: "Header · formas dinámicas",
    description: "Logo, pestañas de formas distintas y CTA a la derecha",
    component: MenuV94,
  },
  {
    number: "V95",
    title: "Header · split glass",
    description: "Separadores verticales entre logo, nav esmerilada y CTA",
    component: MenuV95,
  },
  {
    number: "V96",
    title: "Header · floating dock",
    description: "Dock flotante con insignia de logo y CTA circular",
    component: MenuV96,
  },
  {
    number: "V97",
    title: "Follow · ancho variable",
    description: "Anclas de distinto ancho con corner-shape dinámico",
    component: MenuV97,
  },
  {
    number: "V98",
    title: "Follow · morph de formas",
    description: "Círculo, chevron, hexágono, estrella y ticket a medida",
    component: MenuV98,
  },
  {
    number: "V99",
    title: "Follow · clip-path",
    description: "El indicador copia clip-path y dimensiones de cada ítem",
    component: MenuV99,
  },
  {
    number: "V100",
    title: "Follow · dashed y formas",
    description: "Bordes dashed/dotted con corner-shape y ancho dinámico",
    component: MenuV100,
  },
  {
    number: "V101",
    title: "Follow · vidrio con formas",
    description: "Indicador de vidrio que muta esquinas y tamaño",
    component: MenuV101,
  },
  {
    number: "V102",
    title: "Follow · pestañas rotadas",
    description: "Caja sin deformar pese a rotate y escalas diferentes",
    component: MenuV102,
  },
  {
    number: "V103",
    title: "Glass · tabs refractivos",
    description: "Liquid glass con pestañas de ancho desigual",
    component: MenuV103,
  },
  {
    number: "V104",
    title: "Grid · píldora punteada",
    description: "Fondo de puntos, vidrio esmerilado y borde dotted",
    component: MenuV104,
  },
  {
    number: "V105",
    title: "Barra · marching ants + CTA",
    description: "Contorno SVG animado con nav y CTA sin logo",
    component: MenuV105,
  },
  {
    number: "V106",
    title: "Follow · gradientes y formas",
    description: "El fondo degradado y la forma se sincronizan al pasar",
    component: MenuV106,
  },
  {
    number: "V107",
    title: "Apple glass · sin radio",
    description: "Vidrio refractivo de aristas vivas con thumb cuadrado",
    component: MenuV107,
  },
  {
    number: "V108",
    title: "Vidrio · losas cuadradas",
    description: "Refracción sobre bandas de color con contorno recto",
    component: MenuV108,
  },
  {
    number: "V109",
    title: "Vidrio · esquinas recortadas",
    description: "clip-path biselado sobre vidrio con refracción SVG",
    component: MenuV109,
  },
  {
    number: "V110",
    title: "Vidrio · cuadrados inclinados",
    description: "Aristas rectas con ítems rotados y follower sin deformar",
    component: MenuV110,
  },
  {
    number: "V111",
    title: "HUD · corchetes de vidrio",
    description: "Panel cian con esquinas de mira y refracción líquida",
    component: MenuV111,
  },
  {
    number: "V112",
    title: "HUD · bisel sci-fi",
    description: "Vidrio octogonal con contorno achaflanado y refracción",
    component: MenuV112,
  },
  {
    number: "V113",
    title: "RPG · ranuras de inventario",
    description: "Casillas cuadradas con teclas y selector refractivo",
    component: MenuV113,
  },
  {
    number: "V114",
    title: "HUD · blueprint punteado",
    description: "Cuadrícula técnica, borde dashed y vidrio cian",
    component: MenuV114,
  },
  {
    number: "V115",
    title: "HUD · barra de niveles",
    description: "Segmentos de experiencia con marcas y vidrio verde",
    component: MenuV115,
  },
  {
    number: "V116",
    title: "Vidrio · refracción viva",
    description: "feTurbulence animado que muta la distorsión del cristal",
    component: MenuV116,
  },
  {
    number: "V117",
    title: "Vidrio · dispersión prismática",
    description: "Bordes cian y magenta sobre refracción de doble canal",
    component: MenuV117,
  },
  {
    number: "V118",
    title: "Header · apple glass cuadrado",
    description: "Cabecera sin radio con logo, nav refractiva y CTA",
    component: MenuV118,
  },
  {
    number: "V119",
    title: "Vidrio · costura dotted",
    description: "Cristal cuadrado con puntada interior y borde dotted",
    component: MenuV119,
  },
  {
    number: "V120",
    title: "HUD · retícula y rotación",
    description: "Barras de mira con pestañas inclinadas y vidrio rojo",
    component: MenuV120,
  },
  {
    number: "V121",
    title: "HUD · selección de misiones",
    description: "Tarjetas con indicadores de estado y vidrio táctico",
    component: MenuV121,
  },
  {
    number: "V122",
    title: "HUD · cuadrícula táctica",
    description: "Rejilla de radar con vidrio biselado y refracción",
    component: MenuV122,
  },
];
