<div align="center">

<img src="docs/img/logo.png" alt="Circo Imperial" width="260">

# 🎪 Circo Imperial

### *Donde la fantasía es real*

Web completa de un circo con **venta de entradas con mapa de butacas**, **cuentas de usuario**, **traducción a 12 idiomas**, **bot de WhatsApp**, **gestión de cookies** y un **panel de administración** con todo lo necesario para llevar el circo. Sin base de datos: funciona entera en el navegador.

![Angular](https://img.shields.io/badge/Angular-18-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?logo=tailwindcss&logoColor=white)
![jQuery](https://img.shields.io/badge/jQuery-0769AD?logo=jquery&logoColor=white)

</div>

---

## 📑 Índice

1. [Vista previa](#-vista-previa)
2. [Funcionalidades](#-funcionalidades)
3. [Panel de administración](#%EF%B8%8F-panel-de-administración)
4. [Tecnologías](#-tecnologías)
5. [Instalación y comandos](#-instalación-y-comandos)
6. [Usuarios de prueba](#-usuarios-de-prueba)
7. [Cómo funciona sin base de datos](#-cómo-funciona-sin-base-de-datos)
8. [Estructura del proyecto](#-estructura-del-proyecto)
9. [Personalización](#-personalización)
10. [Versión estática](#-versión-estática)
11. [Notas y limitaciones](#-notas-y-limitaciones)
12. [Próximas mejoras](#-próximas-mejoras)

---

## 🖼️ Vista previa

> Diseño de cada sección de la web. La página es **de una sola pantalla con scroll**: el menú te lleva a cada sección; solo *Comprar entradas*, *Iniciar sesión* e *Idioma* son páginas aparte.

| Inicio | Espectáculos |
|:--:|:--:|
| ![Inicio](docs/img/inicio.jpg) | ![Espectáculos](docs/img/espectaculos.jpg) |
| **Calendario** | **Entradas** |
| ![Calendario](docs/img/calendario.jpg) | ![Entradas](docs/img/entradas.jpg) |
| **Galería** | **Nosotros** |
| ![Galería](docs/img/galeria.jpg) | ![Nosotros](docs/img/nosotros.jpg) |
| **Contacto** | **Pie de página** |
| ![Contacto](docs/img/contacto.jpg) | ![Footer](docs/img/footer.jpg) |

### Panel de administración

![Panel de administración](docs/img/admin.jpg)

### Mapa de butacas

![Mapa de butacas](docs/img/mapa-butacas.png)

Escenario arriba y **137 butacas** en abanico, en tres bloques (izquierda, centro y derecha) y seis filas:

| Zona | Filas | Color | Precio |
|---|---|---|---|
| **Premium** | 1 y 2 | 🔴 Rojo | precio base + 10 € |
| **Preferente** | 3 y 4 | 🟡 Dorado | precio base + 5 € |
| **General** | 5 y 6 | 🔵 Azul | precio base |

Las butacas ocupadas salen en gris y tu selección en verde. Los suplementos y los gastos de gestión se pueden cambiar desde el panel de administración.

---

## ✨ Funcionalidades

### 🌐 Web pública

- **Telón de entrada**: unas cortinas rojas se abren al cargar la web y aparece el logo.
- **Una sola página con secciones**: Inicio · Espectáculos · Calendario · Entradas · Galería · Nosotros · Contacto. El menú marca en dorado la sección en la que estás.
- **Menú fijo** con iconos, botón *Comprar entradas*, icono de **usuario** y icono de **idioma**.
- **Espectáculos**: dos grandes (*El Reino de los Sueños* e *IMPERIUM: El lado oscuro del espectáculo*) y cuatro más (*Imperial sobre Hielo*, *La Fábrica del Tiempo*, *Circo de las Sombras* y *La Gran Gala Imperial*).
- **Calendario** mensual con los días de función marcados y las próximas funciones con acceso directo a la compra.
- **Entradas interactivas** en la propia portada: eliges espectáculo, fecha y butacas en el mapa (con botón **⤢ Ampliar mapa**); los 4 pasos se iluminan según avanzas.
- **Galería** con filtros por espectáculo y **ampliación de foto con animación** al hacer clic.
- **Contacto**: formulario cuyos mensajes llegan a la bandeja de entrada del panel de administración.
- Se puede **navegar sin cuenta**; solo hace falta iniciar sesión para pagar.

### 🎟️ Compra de entradas

1. Elige el **espectáculo** (carteles).
2. Elige la **función** (día, hora, entradas que quedan).
3. Selecciona tus **butacas** en el mapa.
4. Revisa el **pedido** (butacas, zona, gastos de gestión y código promocional).
5. **Paga** (pago *ficticio*: ventana con formulario, animación de proceso y entrada final con QR).

La entrada aparece en **Mis entradas** y el administrador puede **aceptarla, quitarla o borrarla**. Si inicias sesión durante la compra, vuelves a ella con tus butacas ya elegidas.

### 👤 Cuentas

- Página propia de **inicio de sesión y registro** con la estética del circo.
- Validación del formulario (email, contraseñas, aceptación de condiciones).
- Menú de usuario con *Mis entradas*, *Panel de administración* (si eres administrador) y *Salir*.

### 🌍 Idiomas

Página de selección con **bandera propia** para cada idioma y traducción automática de toda la web:

🇪🇸 Español · 🇬🇧 English · 🇫🇷 Français · 🇩🇪 Deutsch · 🇮🇹 Italiano · 🇵🇹 Português · Català · 🇳🇱 Nederlands · 🇵🇱 Polski · 🇷🇺 Русский · 🇨🇳 中文 · 🇯🇵 日本語

### 💬 Bot de WhatsApp

Botón flotante en toda la web (menos en el panel). Abre un chat con **respuestas automáticas** sobre próximas funciones, precios y códigos de descuento, cómo comprar y ubicación (con datos reales del panel) y un botón **«Continuar en WhatsApp»** que abre el chat con el teléfono configurado.

### 🍪 Cookies

Botón flotante a la izquierda: **leer el detalle de las cookies** (nombre, para qué sirve y duración), **aceptar todas**, **rechazar** o **elegir** por categorías (necesarias, preferencias, terceros). Se puede cambiar la decisión en cualquier momento.

---

## 🛠️ Panel de administración

Entra con el icono 👤 del menú (usuario administrador). Es un panel completo, con buscador, notificaciones y confirmaciones antes de borrar.

| Módulo | Qué puedes hacer |
|---|---|
| **📊 Panel de control** | Ingresos, entradas vendidas, ocupación media, tendencia mensual, gráfica de 12 meses, ingresos por espectáculo, próximas funciones, últimas ventas y acciones rápidas |
| **🎭 Espectáculos** | Crear, editar y eliminar; **subir el cartel**; marcar como destacado; **ocultar de la web**; ver estadísticas y funciones de cada uno |
| **📅 Funciones** | **Calendario mensual** y lista; crear, editar, **duplicar (+7 días)**, **cancelar/reactivar** y borrar; barra de ocupación |
| **🎪 Circos** | Alta, edición, activación y aforo |
| **📍 Ciudades** | Alta, edición y resumen de circos y funciones por ciudad |
| **🎟️ Entradas** | Filtros por estado, detalle con **QR**, **aceptar** (una o todas las pendientes), **quitar** (libera butacas), borrar y **exportar a CSV** |
| **🏷️ Promociones** | Códigos de descuento (%), activar/pausar y contador de usos; se aplican en la compra |
| **📈 Informes** | Ingresos, precio medio, entradas por mes, mejores clientes y rendimiento por espectáculo (exportable) |
| **👥 Trabajadores** | Fichas con puesto, teléfono, email, fecha de alta y sueldo; nómina mensual; activos/inactivos |
| **🙍 Usuarios** | Cambiar rol (cliente/administrador), restablecer contraseña y eliminar |
| **✉️ Mensajes** | Bandeja de entrada del formulario de contacto: leer, responder por email, marcar como no leído y eliminar |
| **🖼️ Galería** | Subir o restaurar las 8 fotos de la galería pública |
| **⚙️ Configuración** | Datos del circo (teléfono, email, dirección), suplementos de zona y gastos de gestión por entrada |
| **🕒 Actividad** | Historial de todo lo que se hace en el panel |
| **💾 Copia de seguridad** | Exportar e importar todos los datos en JSON y restablecer los datos de demostración |

---

## 🧰 Tecnologías

| | |
|---|---|
| **Framework** | Angular 18 (componentes *standalone*, *signals* y control de flujo `@if` / `@for`) |
| **Lenguajes** | TypeScript, HTML5, CSS3 |
| **Estilos** | Bootstrap 5.3 + CSS propio |
| **Fuentes** | Cinzel y Cormorant Garamond (Google Fonts) |
| **Traducción** | Google Translate (widget web) |
| **Datos** | `localStorage` del navegador (sin backend ni base de datos) |
| **Versión estática** | HTML, CSS, JavaScript, Bootstrap, Tailwind CSS y jQuery |

---

## 🚀 Instalación y comandos

**Requisitos:** [Node.js](https://nodejs.org) 18.19 o superior (o 20+) y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/circo-imperial.git
cd circo-imperial/angular-app

# 2. Instalar dependencias
npm install

# 3. Arrancar en modo desarrollo (se abre en http://localhost:4200)
npm start
```

Otros comandos:

```bash
npm run build     # compila para producción en dist/circo-imperial
```

> 💡 Si cambias de versión del proyecto y ves datos antiguos, borra el almacenamiento del navegador (F12 → Aplicación → Almacenamiento local) o usa *Panel → Copia de seguridad → Restablecer*.

---

## 🔑 Usuarios de prueba

| Rol | Usuario | Contraseña |
|---|---|---|
| **Administrador** | `circo` | `espectaculo` |
| Cliente | `laura`, `carlos`, `marta`, `pablo`, `ana` | `1234` |

Código promocional de ejemplo: **`IMPERIAL10`** (10 % de descuento). Puedes crear y gestionar más desde *Promociones*.

---

## 💾 Cómo funciona sin base de datos

Todo se guarda en el `localStorage` del navegador bajo la clave `circo-imperial-v4`:
espectáculos, funciones, entradas, usuarios, trabajadores, circos, ciudades, mensajes, promociones, fotos subidas, configuración y registro de actividad.

- Al abrir la web por primera vez se cargan **datos de demostración** (6 espectáculos, funciones de los próximos 45 días, unas 40 ventas, usuarios, equipo y mensajes).
- Los datos son **locales a cada navegador**: lo que hagas en el panel solo se ve en ese navegador.
- Las fotos subidas se reducen y se guardan dentro del propio `localStorage`.
- Usa **Panel → Copia de seguridad** para exportar/importar todo en un `.json`.

> Para un uso real con varios dispositivos haría falta un backend (ver [próximas mejoras](#-próximas-mejoras)).

---

## 📁 Estructura del proyecto

```text
circo-imperial/
├── angular-app/                 # Aplicación Angular
│   ├── src/
│   │   ├── index.html           # Fuentes y script de traducción
│   │   ├── styles.css           # Estilos globales (web, compra, panel…)
│   │   ├── main.ts
│   │   ├── assets/
│   │   │   ├── logo.png
│   │   │   ├── flags/           # Banderas SVG de los idiomas
│   │   │   └── img/             # Fondos de sección, carteles y fotos
│   │   └── app/
│   │       ├── app.ts / .html   # Menú, pie de página y elementos globales
│   │       ├── routes.ts        # Rutas
│   │       ├── store.ts         # Datos, precios y persistencia (localStorage)
│   │       ├── landing.ts/.html # Página principal con todas las secciones
│   │       ├── buy.ts / .html   # Página de compra de entradas
│   │       ├── auth.ts / .html  # Inicio de sesión y registro
│   │       ├── lang.ts          # Selector de idioma
│   │       ├── extras.ts        # Bot de WhatsApp y cookies
│   │       ├── pages.ts         # Mis entradas
│   │       └── admin.ts/.html   # Panel de administración
│   ├── angular.json
│   └── package.json
├── static-web/                  # Versión sencilla (HTML, CSS, JS, Bootstrap, Tailwind, jQuery)
├── docs/img/                    # Imágenes de este README
└── README.md
```

### Rutas

| Ruta | Página |
|---|---|
| `/` | Web principal (todas las secciones) |
| `/entradas` · `/entradas/:id` | Compra de entradas |
| `/acceso` | Iniciar sesión / registrarse |
| `/idioma` | Selector de idioma |
| `/mis-entradas` | Entradas del usuario |
| `/admin` | Panel de administración (solo administradores) |

---

## 🎨 Personalización

**Imágenes** (`angular-app/src/assets/img/`, mismo nombre y formato `.jpg`):

| Archivo | Uso |
|---|---|
| `bg-principal`, `bg-espectaculos`, `bg-calendario`, `bg-entradas`, `bg-galeria`, `bg-nosotros`, `bg-contacto`, `bg-footer`, `bg-admin` | Fondos de cada sección |
| `show-1` … `show-6` | Carteles de los espectáculos |
| `thumb-1` … `thumb-6` | Miniaturas de los espectáculos |
| `gal-1` … `gal-8` | Fotos de la galería |

Los carteles y las fotos también se pueden cambiar **desde el panel de administración** sin tocar archivos.

**Colores y tipografías**: variables en la parte superior de `src/styles.css`:

```css
:root{ --red:#b3121f; --gold:#f2c14e; --night:#0b1030 }
```

**Precios**: suplementos de zona y gastos de gestión en *Panel → Configuración*. El precio base de cada función se fija al crearla.

**Datos de contacto y teléfono de WhatsApp**: *Panel → Configuración*.

**Idiomas**: lista `langs` en `src/app/lang.ts` (código de Google Translate, nombre y bandera `assets/flags/xx.svg`).

---

## 🧱 Versión estática

La carpeta `static-web/` contiene una versión **sencilla** hecha solo con HTML, CSS y JavaScript, con Bootstrap, Tailwind CSS (CDN) y jQuery (filtros y formulario). Ábrela haciendo doble clic en `static-web/index.html`. No incluye la compra de entradas ni el panel de administración.

---

## ⚠️ Notas y limitaciones

- El **pago es ficticio**: no se realiza ningún cargo ni se guardan datos de tarjeta.
- La **traducción** usa Google Translate y requiere conexión a internet. Los textos que forman parte de las imágenes de fondo (por ejemplo, los títulos de las secciones) no se traducen.
- El diseño está pensado para **pantallas de ordenador**; en móvil los textos de las secciones se ven muy pequeños.
- Las contraseñas se guardan en el navegador **sin cifrar**: es una demo, no uses contraseñas reales.
- El cambio de la elección de cookies se guarda, pero por ahora no bloquea servicios de terceros.

---

## 🗺️ Próximas mejoras

- [ ] Backend real (Node/Express, Firebase o similar) con base de datos y autenticación segura
- [ ] Pasarela de pago real (Stripe / Redsys)
- [ ] Envío de entradas por email con PDF y QR
- [ ] Diseño adaptado a móvil y tablet
- [ ] Escáner de QR en la entrada del circo
- [ ] Traducciones propias en lugar de traducción automática
- [ ] Tienda oficial (peluches, camisetas y recuerdos)

---

<div align="center">

Hecho con ❤️ y mucha magia · **Circo Imperial** — *Dos mundos. Una leyenda.*

</div>
