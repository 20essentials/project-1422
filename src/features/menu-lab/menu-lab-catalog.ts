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
];
