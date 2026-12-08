# Analítica — Mujeres Tech Huánuco

## IDs
| Herramienta | ID | Dónde vive |
|---|---|---|
| Google Tag Manager | `GTM-MQGG7DSD` | `config/analytics.config.ts` → `gtmId` (se inyecta en el HTML) |
| Google Analytics 4 | `G-H6W8G8Z0PQ` | `config/analytics.config.ts` → `ga4Id` (referencia; se configura **dentro** de GTM) |

## Arquitectura
- La página instala **solo Google Tag Manager** con el snippet estándar:
  - `<head>`: snippet JS (`src/components/Analytics.astro`, `placement="head"`).
  - Inicio del `<body>`: `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MQGG7DSD">`.
- **GA4 se carga desde dentro del contenedor GTM** (etiqueta de Google `G-H6W8G8Z0PQ`, confirmado en el contenedor publicado). Por eso se quitó el snippet directo `gtag/js` + `gtag('config', …)` que existía antes: tener ambos duplicaría el `page_view`.
- Los eventos de interacción se envían **solo** como objetos planos al `dataLayer` (`pushDataLayerEvent` en `src/lib/analytics.ts`). No se llama a `gtag('event', …)`. GTM los recibe con activadores de *Evento personalizado* y los reenvía a GA4 con una etiqueta *GA4 Event*.

## Eventos (dataLayer)
| Evento | Cuándo | Parámetros |
|---|---|---|
| `cta_postular_click` | Clic en cualquier botón "Postular" | `cta_location` (`hero`, `nav`, `seccion`, `footer`*), `link_text`, `link_url` (URL del formulario **con los UTM** de la visita) |
| `nav_click` | Clic en un enlace interno del menú (desktop, móvil) o logo del footer | `nav_location` (`header_desktop`, `mobile_nav`, `footer`), `link_text`, `target_section` |
| `faq_open` | Se **abre** una pregunta del FAQ (cerrar no envía nada) | `question_text`, `question_index` (1..n) |
| `scroll_depth` | Al llegar al 25, 50, 75 y 90 % de la página (una vez cada uno) | `percent_scrolled` |
| `section_view` | Una sección entra en pantalla (una vez por sección y carga) | `section_id`, `section_name` |
| `outbound_click` | Clic en "Conócenos" (laboratoria.la) o en una nota de prensa | `link_text`, `link_url`, `link_domain`, `outbound_location` (`footer`, `mobile_nav`, `medios`), `link_type` (`partner`, `media`) |
| `carousel_slide_change` | El usuario cambia de slide en el carrusel de prensa (swipe, paginación o teclado; el autoplay no cuenta) | `carousel_name` (`medios`), `slide_index`, `article_title`, `article_source` |

\* El footer actual no tiene botón "Postular"; `footer` queda reservado por si se agrega.

Ubicaciones de Postular: hero (`hero`), barra superior desktop y menú móvil (`nav`), botón de la sección beca / "¿Cómo participar?" (`seccion`).

No hay videos en la landing. No se envían datos personales.

## Configuración en GTM (contenedor GTM-MQGG7DSD)
1. **Etiqueta de Google (GA4)**: ya existe en el contenedor publicado con `G-H6W8G8Z0PQ` (page_view automático). No agregar otra.
2. **Variables de capa de datos** (Variables → Nueva → Variable de capa de datos, versión 2):
   `DLV - cta_location`, `DLV - link_text`, `DLV - link_url`, `DLV - nav_location`, `DLV - target_section`, `DLV - question_text`, `DLV - question_index`, `DLV - percent_scrolled`, `DLV - section_id`, `DLV - section_name`, `DLV - link_domain`, `DLV - outbound_location`, `DLV - link_type`, `DLV - carousel_name`, `DLV - slide_index`, `DLV - article_title`, `DLV - article_source` (nombre de la variable de capa de datos = nombre del parámetro).
3. **Activadores** (Activadores → Nuevo → *Evento personalizado*), uno por evento, nombre del evento exacto:
   `cta_postular_click`, `nav_click`, `faq_open`, `scroll_depth`, `section_view`, `outbound_click`, `carousel_slide_change`.
4. **Etiquetas** (Etiquetas → Nueva → *Google Analytics: evento de GA4*):
   - ID de medición: `G-H6W8G8Z0PQ`.
   - Nombre del evento: `{{Event}}`.
   - Parámetros de evento: los de la tabla anterior (p. ej. `cta_location = {{DLV - cta_location}}`).
   - Activador: el evento personalizado correspondiente.
   Se puede usar una sola etiqueta con `{{Event}}` y todos los parámetros (los que no apliquen llegan vacíos y GA4 no los registra), o una etiqueta por evento.
5. **Vista previa** (Tag Assistant) en la landing: verificar que cada evento aparece una sola vez y que la etiqueta GA4 Event se dispara.
6. **Publicar** el contenedor.
7. **GA4 → Administrar → Definiciones personalizadas → Crear dimensión personalizada** (alcance: *Evento*), una por parámetro que se quiera ver en informes:
   `cta_location`, `link_text`, `link_url`, `nav_location`, `target_section`, `question_text`, `question_index`, `percent_scrolled`, `section_id`, `section_name`, `link_domain`, `outbound_location`, `link_type`, `carousel_name`, `slide_index`, `article_title`, `article_source`.
8. Opcional: marcar `cta_postular_click` como **evento clave** en GA4.

Nota: la medición mejorada de GA4 ya envía `scroll` (90 %) y `click` (salientes) de forma automática. Son eventos con otro nombre, así que no duplican `scroll_depth` ni `outbound_click`, pero conviene no contarlos dos veces en los informes.
