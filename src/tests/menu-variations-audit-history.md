# Menu Variations Audit History

Script: `src/tests/menu-variations-audit.mjs`
Run: `node src/tests/menu-variations-audit.mjs`

Metodología:
- Levanta `astro preview` en un puerto aislado (`AUDIT_PORT`, por defecto 4399) y lo cierra al terminar.
- Usa Playwright Chromium a 1280x900 sobre `/menu-variations/`.
- Recorre las 106 tarjetas y todos los `nav[data-menu-nav]` (incluidos múltiples nav por tarjeta).
- Por cada botón visible dispara `pointerenter` y verifica sobre el indicador (`[data-tab-indicator]` o `.menu-lab-selected-bg`):
  - pintura visible (background-color con alpha > 0.02, background-image, borde o box-shadow),
  - opacidad > 0.9,
  - ancho/alto finales iguales a `offsetWidth`/`offsetHeight` del botón (sin esperar a la transición),
  - `border-shape`, `clip-path` y `rotate` sincronizados con el botón cuando el botón define forma (rotate sobre el valor final inline, sin esperar la transición),
  - ausencia de indicador solo si el botón no pinta fondo.
- Prueba `click` + `pointerleave`: `data-active` se mueve y el indicador vuelve al ancho del activo.
- Verifica estructura de headers (logo anchor + CTA), `content-visibility: auto`, `contain-intrinsic-size`, estado `data-out-view` / pausa de animaciones fuera de pantalla, overflow horizontal y errores de consola/página.
- Verifica el scaffolding compartido de Preview: un botón por tarjeta, una sola sección 100vw×100vh, precarga `fondo.avif` en `requestIdleCallback`, apertura por variación con clon del menú y tab-follow activo, cierre, y segmented toggle desktop/mobile sin overflow.
- Guarda capturas de hasta 10 fallos en `.tmp/menu-variations-audit/` y append-ea el resultado aquí.
## 2026-12-23T13:16:19.698Z — FAIL
- Command: `node src/tests/menu-variations-audit.mjs` (Playwright Chromium, astro preview :4399)
- Checks: hover pointerenter on every visible tab, click selection + pointerleave reset, indicator paint/opacity/size/shape/rotate sync, header logo+CTA structure, content-visibility + IntersectionObserver off-screen gating + animation pause, console/page errors, horizontal overflow
- Stats: {"cards":106,"navs":105,"buttons":503,"indicators":423,"hovers":503,"clicks":105,"headersWithLogoCta":11}
- Optimization: {"contentVisibility":"auto","containIntrinsicSize":"auto 222px","outView":101,"inView":5,"pausedOutView":"paused","horizontalOverflow":false}
- Issues: 9
  - {"check":"hover-follow","number":"V34","text":"Studio","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"66px","btnW":66,"indH":"31px","btnH":31,"bg":"rgb(255, 255, 255)"}
  - {"check":"hover-follow","number":"V34","text":"Soluzioni","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"80px","btnW":80,"indH":"31px","btnH":31,"bg":"rgb(255, 255, 255)"}
  - {"check":"hover-follow","number":"V34","text":"Lavori","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"63px","btnW":63,"indH":"31px","btnH":31,"bg":"rgb(255, 255, 255)"}
  - {"check":"hover-follow","number":"V34","text":"Contatti","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"75px","btnW":75,"indH":"31px","btnH":31,"bg":"rgb(255, 255, 255)"}
  - {"check":"hover-follow","number":"V102","text":"Servizi","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"70px","btnW":70,"indH":"36px","btnH":36,"bg":"rgb(255, 255, 255)"}
  - {"check":"hover-follow","number":"V102","text":"Soluzioni Energetiche","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"154px","btnW":154,"indH":"36px","btnH":36,"bg":"rgb(255, 255, 255)"}
  - {"check":"hover-follow","number":"V102","text":"Lavori","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"67px","btnW":67,"indH":"36px","btnH":36,"bg":"rgb(255, 255, 255)"}
  - {"check":"hover-follow","number":"V102","text":"Contatti","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":true,"rotateOk":false,"indW":"79px","btnW":79,"indH":"36px","btnH":36,"bg":"rgb(255, 255, 255)"}
  - {"check":"header-structure","number":"V105","hasLogo":false,"hasCta":true}
- Errors: 0
## 2026-12-23T13:17:45.116Z — PASS
- Command: `node src/tests/menu-variations-audit.mjs` (Playwright Chromium, astro preview :4399)
- Checks: hover pointerenter on every visible tab, click selection + pointerleave reset, indicator paint/opacity/size/shape/rotate sync, header logo+CTA structure, content-visibility + IntersectionObserver off-screen gating + animation pause, console/page errors, horizontal overflow
- Stats: {"cards":106,"navs":105,"buttons":503,"indicators":423,"hovers":503,"clicks":105,"headersWithLogoCta":11}
- Optimization: {"contentVisibility":"auto","containIntrinsicSize":"auto 222px","outView":101,"inView":5,"pausedOutView":"paused","horizontalOverflow":false}
- Issues: 0
- Errors: 0
## 2026-12-23T13:29:01.073Z — FAIL
- Command: `node src/tests/menu-variations-audit.mjs` (Playwright Chromium, astro preview :4399)
- Checks: hover pointerenter on every visible tab, click selection + pointerleave reset, indicator paint/opacity/size/shape/rotate sync, header logo+CTA structure, content-visibility + IntersectionObserver off-screen gating + animation pause, console/page errors, horizontal overflow
- Stats: {"cards":122,"navs":121,"buttons":569,"indicators":489,"hovers":569,"clicks":121,"headersWithLogoCta":12}
- Optimization: {"contentVisibility":"auto","containIntrinsicSize":"auto 222px","outView":117,"inView":5,"pausedOutView":"paused","horizontalOverflow":false}
- Issues: 8
  - {"check":"hover-follow","number":"V109","text":"Home","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"69px","btnW":69,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.38)"}
  - {"check":"hover-follow","number":"V109","text":"Studio","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"71px","btnW":71,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.38)"}
  - {"check":"hover-follow","number":"V109","text":"Lavori","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"68px","btnW":68,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.38)"}
  - {"check":"hover-follow","number":"V109","text":"Contatti","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"80px","btnW":80,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.38)"}
  - {"check":"hover-follow","number":"V112","text":"ARMERIA","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"78px","btnW":78,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.4)"}
  - {"check":"hover-follow","number":"V112","text":"EQUIP","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"63px","btnW":63,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.4)"}
  - {"check":"hover-follow","number":"V112","text":"STATO","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"63px","btnW":63,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.4)"}
  - {"check":"hover-follow","number":"V112","text":"CODEX","painted":true,"wOk":true,"hOk":true,"opacityOk":true,"shapeOk":false,"rotateOk":true,"indW":"66px","btnW":66,"indH":"34px","btnH":34,"bg":"rgba(187, 187, 188, 0.4)"}
- Errors: 0
## 2026-12-23T13:30:11.612Z — PASS
- Command: `node src/tests/menu-variations-audit.mjs` (Playwright Chromium, astro preview :4399)
- Checks: hover pointerenter on every visible tab, click selection + pointerleave reset, indicator paint/opacity/size/shape/rotate sync, header logo+CTA structure, content-visibility + IntersectionObserver off-screen gating + animation pause, console/page errors, horizontal overflow
- Stats: {"cards":122,"navs":121,"buttons":569,"indicators":489,"hovers":569,"clicks":121,"headersWithLogoCta":12}
- Optimization: {"contentVisibility":"auto","containIntrinsicSize":"auto 222px","outView":117,"inView":5,"pausedOutView":"paused","horizontalOverflow":false}
- Issues: 0
- Errors: 0
## 2026-12-23T14:07:55.378Z — PASS
- Command: `node src/tests/menu-variations-audit.mjs` (Playwright Chromium, astro preview :4399)
- Checks: hover pointerenter on every visible tab, click selection + pointerleave reset, indicator paint/opacity/size/shape/rotate sync, header logo+CTA structure, content-visibility + IntersectionObserver off-screen gating + animation pause, console/page errors, horizontal overflow
- Stats: {"cards":122,"navs":121,"buttons":569,"indicators":489,"hovers":569,"clicks":121,"headersWithLogoCta":12}
- Optimization: {"contentVisibility":"auto","containIntrinsicSize":"auto 222px","outView":117,"inView":5,"pausedOutView":"paused","horizontalOverflow":false}
- Issues: 0
- Errors: 0
## 2026-12-23T14:10:07.755Z — PASS
- Command: `node src/tests/menu-variations-audit.mjs` (Playwright Chromium, astro preview :4399)
- Checks: hover pointerenter on every visible tab, click selection + pointerleave reset, indicator paint/opacity/size/shape/rotate sync, header logo+CTA structure, content-visibility + IntersectionObserver off-screen gating + animation pause, console/page errors, horizontal overflow
- Stats: {"cards":122,"navs":121,"buttons":569,"indicators":489,"hovers":569,"clicks":121,"headersWithLogoCta":12,"previewTriggers":122}
- Optimization: {"contentVisibility":"auto","containIntrinsicSize":"auto 222px","outView":117,"inView":5,"pausedOutView":"paused","horizontalOverflow":false}
- Issues: 0
- Errors: 0
