# Instrucciones para asistentes de IA — Web de BEST Las Palmas

Este archivo lo leen automáticamente Claude Code (a través de `CLAUDE.md`), Codex de ChatGPT y
otras herramientas de IA para programar. Explica cómo está hecha la web y cómo hacer cambios
de forma segura. **Mantenlo actualizado** cuando cambie algo de lo que se describe aquí.

## Con quién hablas

Normalmente la persona que te pide cambios es miembro de la asociación y **no es programadora**.

- Habla en **español**, claro y sin jerga. Explica qué vas a hacer y por qué.
- Haz tú los pasos técnicos (instalar, descargar, probar, subir). La persona solo debe:
  iniciar sesión en GitHub cuando se le pida, revisar el resultado y pulsar «Merge».
- Enséñale el cambio funcionando en local (`npm run dev`) antes de subir nada.
- Si una petición es ambigua o tiene un fallo evidente (fecha incoherente, foto que no encaja),
  dilo y propón la solución en lugar de adivinar en silencio.

## Qué es el proyecto

- Web pública de BEST Las Palmas (Board of European Students of Technology).
- Hecha originalmente con **Lovable**. Tecnología: Vite + React + TypeScript + Tailwind CSS + shadcn/ui.
- Repositorio: https://github.com/BEST-Las-Palmas/best-lp-connect
- Publicación: **Netlify** (ver `netlify.toml`). Cada cambio que llega a la rama `main` se
  compila con `npm run build` y se publica solo en unos minutos.
- Idiomas: español (por defecto) e inglés. Botón de idioma en la cabecera.

## Preparar el ordenador (solo la primera vez)

Requisitos: **Git** y **Node.js (LTS)**.

- Windows: `winget install --id Git.Git -e` y `winget install --id OpenJS.NodeJS.LTS -e`
  (después hay que reabrir la terminal para que se actualice el PATH).
- macOS: `brew install git node`.

Después:

```bash
git clone https://github.com/BEST-Las-Palmas/best-lp-connect.git
cd best-lp-connect
npm install
npm run dev        # abre la web en http://localhost:8080
```

Si el proyecto ya está descargado, **antes de empezar** trae la última versión:

```bash
git switch main
git pull
npm install
```

## Dónde está cada cosa

Casi todo el contenido está en archivos de datos; la mayoría de cambios **no requieren tocar código**.

| Qué | Dónde |
|---|---|
| Todos los textos (ES / EN) | `src/locales/es.json` y `src/locales/en.json` |
| Próximos eventos / eventos pasados | `src/settings/events-upcoming.json`, `src/settings/events-past.json` |
| Próximos cursos / cursos pasados | `src/settings/courses-upcoming.json`, `src/settings/courses-past.json` |
| Plantillas de ejemplo | `src/settings/*-example.json` (no se muestran en la web) |
| Junta directiva | `src/settings/about.json` |
| Patrocinadores (portada) | `src/settings/sponsors-current.json`, `src/settings/sponsors-past.json` |
| Redes sociales | `src/settings/social-links.json` |
| Testimonios | `src/settings/testimonials.json` |
| Teléfono de contacto | constante `phoneNumber` en `src/pages/Contact.tsx` |
| Imágenes | `src/assets/` (se cargan con `getImage('assets/...')` de `src/lib/imageMap.ts`) |
| Páginas | `src/pages/` (`Home`, `About`, `Events`, `EventDetail`, `CourseDetail`, `Contact`) |
| Componentes (cabecera, pie…) | `src/components/` |

### Cómo funcionan los textos

Los JSON de `settings/` no contienen el texto, sino **claves** (`titleKey`, `dateKey`,
`position`, `quote`…) que se buscan en `locales/es.json` y `locales/en.json`.

- Al añadir contenido nuevo, crea la clave en **los dos idiomas**. Si solo te dan el texto en
  español, tradúcelo tú al inglés (y viceversa) y dilo.
- Las claves deben ser únicas. Sigue el patrón existente: `events.upcoming.N.title`,
  `courses.past.N.date`, etc.
- Comprueba que los JSON siguen siendo válidos después de editarlos.

## Tareas habituales

### Añadir un evento o curso próximo
1. Copia la estructura de `events-upcoming-example.json` / `courses-upcoming-example.json`
   (o de un elemento existente) en `events-upcoming.json` / `courses-upcoming.json`.
2. Usa un `id` que no exista en **ninguno** de los JSON de eventos ni de cursos.
3. Crea sus textos en `es.json` y `en.json`.
4. `type` de evento: `workshop`, `competition`, `internal` o `cultural`. Los cursos usan `course`.

### Pasar un evento o curso a «pasados»
Mueve el objeto del archivo `*-upcoming.json` al `*-past.json` correspondiente (los más
recientes primero). En pasados se muestra el botón «Ver galería» en lugar de «Ver más».
Si el elemento usaba `shortdescriptionKey`, añade también `descriptionKey`.

### Añadir fotos a una galería
1. **Optimiza siempre las fotos** antes de añadirlas (ver más abajo). Nunca subas fotos de
   cámara o móvil tal cual (pesan varios MB y la web se vuelve lenta).
2. Guárdalas en una carpeta propia, p. ej. `src/assets/courses/<nombre-curso>/foto-01.jpg` o
   `src/assets/events/<nombre-evento>/foto-01.jpg`.
3. Añade las rutas al array `gallery` del evento/curso: `"assets/courses/<nombre>/foto-01.jpg"`.
4. Comprueba en el navegador que la galería abre, que todas cargan y que ninguna sale girada.

### Cambiar la junta directiva
- Edita `src/settings/about.json`: `name`, `position` y `quote` (claves de texto), `image`,
  `email` (en minúsculas, `@best-eu.org`) y `linkedin` (opcional).
- Si alguien no tiene foto, deja `"image": ""` y se mostrarán sus iniciales.
- Fotos de la junta: cuadradas o casi, recortadas a la cara, ~400 px, en `src/assets/board/`.
  Si la foto viene ya dentro de un círculo con fondo, recórtala al círculo.
- Usa los cargos en el género correcto en español (Presidenta / Presidente, etc.).

### Patrocinadores
Cada patrocinador lleva `id`, `name`, `url` e `image` (logo en `src/assets/`). Si las dos
listas están vacías, la sección de patrocinadores no aparece en la portada.

## Fotos: reglas de optimización

- Formato final **JPG** (calidad ~80–85). Convierte HEIC (iPhone) y PNG fotográficos a JPG.
- Tamaño: lado mayor **1600 px** para galerías, **400 px** para fotos de la junta.
- Respeta la orientación EXIF (que no salgan giradas).
- Nombres sin espacios ni tildes: `foto-01.jpg`, `nombre.jpg`.
- En Windows puedes usar `scripts/optimizar-fotos.ps1` (ver su cabecera). En macOS/Linux,
  usa `sips`, ImageMagick o `sharp`.
- Recuerda a la persona que la web es pública: las personas que aparecen en las fotos
  deberían estar de acuerdo en salir.

## Antes de subir: comprobar

1. Revisa el cambio en `npm run dev` (en español y en inglés si has tocado textos).
2. Mira la consola del navegador: no debe haber errores nuevos.
3. Ejecuta `npm run build`: debe terminar sin errores (es lo mismo que hará Netlify).
   Borra la carpeta `dist/` después.
4. `npm install` puede modificar `package-lock.json`; **no lo incluyas** en el cambio salvo
   que se hayan añadido dependencias a propósito.

## Cómo publicar (flujo obligatorio)

**Nunca subas directamente a `main`.** Siempre:

1. Crea una rama con un nombre descriptivo: `git switch -c evento-best-development`.
2. Haz commit con un mensaje en español que explique el cambio.
3. `git push -u origin <rama>`.
   - La primera vez, Git pedirá iniciar sesión en GitHub. **Inicia sesión la persona, no tú.**
     No pidas ni escribas contraseñas o tokens. Si el navegador que se abre no es el adecuado,
     se puede usar el modo con código: `git config credential.gitHubAuthModes device`.
4. Crea la **pull request** hacia `main` (con `gh pr create` si está instalado, o abriendo
   `https://github.com/BEST-Las-Palmas/best-lp-connect/compare/main...<rama>?expand=1`).
   Escribe en la descripción una lista de los cambios.
5. La persona (u otra persona de la asociación) revisa la pull request y pulsa
   **«Merge pull request»**. Netlify publica la web en unos minutos.

## Qué no hacer

- No subir a `main` sin pull request, ni forzar (`git push --force`) ramas compartidas.
- No guardar contraseñas, tokens ni datos privados en el repositorio (es **público**).
- No cambiar la tecnología, el diseño general ni dependencias sin que lo pidan expresamente.
- No borrar contenido que no te han pedido quitar; si algo parece obsoleto, pregunta.
- No modificar `src/components/ui/` (componentes base de shadcn) salvo que sea necesario.
