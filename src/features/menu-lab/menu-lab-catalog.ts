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
];
