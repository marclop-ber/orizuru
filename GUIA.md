# Orizuru: guía para tenerla como tu propia app

*Dobla una idea, despliega una historia.* Orizuru es el nombre japonés de la grulla de papel; la leyenda dice que quien dobla mil cumple un deseo. En el logo vuela dentro de la luz de la Atalaya, el faro de papel que vigila tus historias.

Con esto, Orizuru vive en tu propio enlace y no necesitas Claude para usarla. Tus historias se guardan en **su propio proyecto de Supabase** (gratis, aparte de Madriguera) y se sincronizan entre el celular y la compu. La IA que escribe es la del servidor que tú registres (OpenRouter, OpenAI, Anthropic, etc.).

Tiempo aproximado: 20–25 minutos, una sola vez.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa: chat, cuaderno, Atalaya (memoria), ajustes, pantalla de entrada y sincronización |
| `config.js` | Los 2 datos de tu proyecto de Supabase (paso 3) |
| `supabase.sql` | Crea la tabla de historias y sus permisos (paso 2) |
| `logo.svg` | El logo de la grulla y el faro (aparece en la pantalla de entrada) |
| `sw.js` y `manifest.webmanifest` | Permiten instalarla en el celular como app y abrirla sin conexión |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | Los íconos de la app instalada |

> En Madriguera también había `madriguera-nube.js` y `crear_independiente.py`. Hacían falta porque esa app nació dentro de Claude y había que "traducirla". Orizuru ya nació independiente: la conexión con Supabase va dentro de `index.html`, así que no necesita esos archivos.

## 1. Crea el proyecto de Orizuru en Supabase
1. Entra a https://supabase.com con tu cuenta de siempre (la misma con la que hiciste Madriguera).
2. Toca **New project**.
3. Llena los datos:
   - **Name:** `orizuru`
   - **Database Password:** inventa una y guárdala en un lugar seguro. Es la contraseña interna de la base de datos, **no** la que usarás para entrar a la app.
   - **Region:** la más cercana a ti (por ejemplo *East US* o *South America (São Paulo)*).
4. Toca **Create new project** y espera 1 o 2 minutos a que termine de prepararse.

> El plan gratis permite **2 proyectos activos** (Madriguera + Orizuru caben justo). Si un proyecto pasa una semana sin usarse, Supabase lo pausa; se reactiva con un clic en **Restore project**. Tus datos no se pierden.

## 2. Crea la tabla de historias
1. Dentro del proyecto **orizuru**, en el menú izquierdo: **SQL Editor → New query**.
2. Abre `supabase.sql`, copia todo su contenido y pégalo (que no quede nada más en el editor).
3. Presiona **Run**.
4. Si aparece el aviso *"Problema potencial detectado… operaciones destructivas"*, toca **Ejecutar consulta**. Lo provoca la línea `drop policy if exists`, que solo reinicia el permiso de la tabla; no borra nada.
5. Debe decir *Success. No rows returned.*

Esto crea una tabla privada `stories` donde cada cuenta solo ve sus historias.

## 3. Pon los datos del proyecto en `config.js`
1. En Supabase ve a **Project Settings** (engrane abajo a la izquierda) → **API** (o **Data API** / **API Keys**).
2. Copia la **Project URL** (algo como `https://abcdxyz.supabase.co`).
3. Copia la clave **anon public** o **publishable** (empieza con `eyJ…` o con `sb_publishable_…`).
4. Abre `config.js` con el Bloc de notas y reemplaza los dos valores entre las comillas:
```js
window.HISTORIAS_CONFIG = {
  supabaseUrl: 'https://TU-PROYECTO.supabase.co',
  supabaseAnonKey: 'TU-CLAVE-PUBLICA'
};
```
5. Guarda el archivo.

**Nunca uses la clave `service_role` ni la `secret`**: esas sí son secretas. La pública está hecha para ir en páginas web; lo que protege tus datos son los permisos del paso 2.

## 4. Publica la app con tu propio enlace (GitHub Pages, gratis)
1. Entra a https://github.com. Arriba a la derecha, **+ → New repository**. Nombre: `orizuru`, **Public**, y **Create repository**.
2. En el repositorio nuevo, toca **uploading an existing file** y arrastra **todos** los archivos de esta carpeta: `index.html`, `config.js`, `logo.svg`, `sw.js`, `manifest.webmanifest` y los 4 `.png`. Luego **Commit changes**.
   (No hace falta subir `GUIA.md` ni `supabase.sql`, aunque no pasa nada si los subes.)
3. Ve a **Settings → Pages**. En *Branch* elige `main` y la carpeta `/ (root)`, y toca **Save**.
4. En 1 o 2 minutos aparece tu enlace: `https://TU-USUARIO.github.io/orizuru/`

Alternativa aún más rápida: entra a https://app.netlify.com/drop y arrastra la carpeta completa.

> Si después cambias `config.js` (u otro archivo), vuelve a subirlo al repositorio con **Add file → Upload files**; reemplaza al anterior.

## 5. Dile a Supabase cuál es tu enlace
En el proyecto **orizuru** de Supabase, ve a **Authentication → URL Configuration**:
- **Site URL:** pon tu enlace, `https://TU-USUARIO.github.io/orizuru/`, y toca **Save**.
- **Redirect URLs:** toca **Add URL** y agrega ese mismo enlace.

Así los correos de "confirma tu cuenta" y "olvidé mi contraseña" te llevan a Orizuru. (Esto no afecta a Madriguera: es otro proyecto.)

## 6. Crea tu cuenta y entra
1. Abre tu enlace. Aparece la pantalla de entrada.
2. Escribe tu correo y **la contraseña que quieras** (mínimo 6 caracteres) y toca **Crear cuenta**.
   Puedes usar el mismo correo de Madriguera con otra contraseña: para este proyecto es una cuenta nueva.
3. Revisa tu correo (y la carpeta de spam) y toca el enlace de confirmación.
4. Vuelve a la app, escribe correo y contraseña y toca **Entrar**.

Si ya habías escrito historias **sin cuenta** en ese dispositivo, se suben solas a tu cuenta al entrar. Si las tienes en otro navegador, pásalas con ☰ → **Copia .json** en uno, y ☰ → **Importar** en el otro.

## 7. Registra tu servidor de IA (en cada dispositivo)
Toca **⚙ Ajustes → Servidor de IA**:
1. Elige una plantilla (por ejemplo **OpenRouter**).
2. Pega tu **clave API**.
3. Elige el **modelo** (con **Cargar lista** ves todos los disponibles).
4. Toca **Probar conexión**.
5. En **Contexto del modelo**, pon el tamaño real de su ventana (ej. 128000).

La clave API **no se sincroniza** a propósito: escríbela una vez en el celular y otra en la compu. Lo demás (instrucciones, largo mínimo, texto de ejemplo) sí se sincroniza.

## 8. Instálala en tu celular
- **Android (Chrome):** abre tu enlace → menú ⋮ → **Instalar app** (o *Agregar a pantalla principal*).
- **iPhone (Safari):** abre tu enlace → botón **Compartir** → **Agregar a inicio**.

Queda con el ícono de la grulla y el faro y se abre a pantalla completa, como una app normal. Entra con el mismo correo y verás todo lo de la compu.

---

## Cómo se usa
- **✦ Cuaderno**: personajes, relaciones y lugar. Se envía a la IA en cada mensaje.
- **Tu idea**: escríbela abajo. Puede ser una frase o un resumen largo y detallado, con tus aclaraciones entre rayas. La IA escribe el capítulo completo, en párrafos, siguiendo cada hecho en orden.
- **continúa** (o el botón **Sigue ❧**): la IA decide qué pasa después.
- Debajo de cada respuesta: ‹ › versiones · ⧉ copiar · ✎ editar · ↻ regenerar · ＋ alargar · 🗑 borrar.
- **☀ / ☾** cambia entre modo claro y oscuro.

### Respuestas largas
- Las instrucciones piden capítulos de 3500 a 5000 palabras.
- **Largo mínimo** (⚙ → Escritura): si el modelo se detiene antes, la app le pide que siga desde la última frase, dentro de la misma respuesta. Ponlo en 0 para desactivarlo.
- Escribe "corta" o "breve" en tu idea para una escena corta.
- **Texto de ejemplo** (⚙ → Escritura): pega un capítulo tuyo y la IA imitará su voz, ritmo y extensión. Se envía en cada mensaje, así que cuesta algunos tokens más.

### Memoria: la Atalaya
Cuando la historia se acerca al límite del modelo, lo más antiguo se resume solo en la **Atalaya** (dentro de ✦ Cuaderno): cronología, relaciones, secretos, detalles e hilos pendientes. Puedes editarla a mano.

### Sincronización
- Se sincronizan las historias (con cuaderno, Atalaya y versiones) y los ajustes de escritura.
- No se sincroniza la clave API del modelo.
- Si editas la misma historia en dos dispositivos a la vez, se queda la versión más reciente.
- **Cerrar sesión** (⚙ → Cuenta) sube los últimos cambios y quita las historias de ese dispositivo. Siguen en tu cuenta.

### Almacenamiento
Además de la nube, todo se guarda en el navegador con IndexedDB, que admite cientos de MB. En ☰ ves cuánto llevas usado. Sin internet puedes leer y editar, y se sincroniza al volver la conexión. Para escribir con la IA sí necesitas internet.

---

## Problemas comunes
- **"Could not find the table 'public.stories'"**: falta el paso 2, o lo corriste en el proyecto de Madriguera en vez del de Orizuru.
- **"Invalid API key" o no carga la pantalla de entrada**: revisa los dos datos de `config.js` (paso 3) y vuelve a subirlo a GitHub.
- **"Correo o contraseña incorrectos"**: la cuenta de Orizuru es distinta a la de Madriguera. Si no la has creado, usa **Crear cuenta**; si olvidaste la contraseña, **Olvidé mi contraseña**.
- **"Email not confirmed"**: toca el enlace del correo de confirmación (revisa spam).
- **El correo de confirmación o recuperación abre una página rara**: revisa el *Site URL* y las *Redirect URLs* (paso 5).
- **Ya no sincroniza después de unos días sin usarla**: el proyecto se pausó; en Supabase toca **Restore project**.
- **"Failed to fetch" al escribir**: revisa tu clave API y el modelo con **Probar conexión**.
- **Respuestas cortadas a la mitad**: sube **Tokens por tramo** en ⚙ → Escritura.

### Modelo en tu propio PC (Ollama / LM Studio)
- `localhost` solo funciona en el mismo PC. Desde el celular usa la IP del PC en tu wifi, por ejemplo `http://192.168.1.50:11434/v1`.
- Ollama: antes de iniciarlo, define `OLLAMA_HOST=0.0.0.0` y `OLLAMA_ORIGINS=*`.
- LM Studio: activa "Serve on Local Network" y CORS.
- Una página `https://` (GitHub Pages) puede ser bloqueada al conectarse a un servidor `http://` local. En ese caso, abre `index.html` directamente en el PC.

### Sobre la censura
La app no agrega ningún filtro. Las instrucciones (⚙) indican que es ficción adulta, sin avisos ni moralejas, y puedes editarlas. Lo que el modelo acepte escribir depende del modelo y del proveedor que elijas.
