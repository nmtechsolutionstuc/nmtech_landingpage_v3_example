# NMTECH SOLUTIONS — Landing Page

Landing page estática para **NMTECH SOLUTIONS** (Datos, Ingeniería, Servicios SQL y
Ebooks), construida con **Vite + React + JavaScript + CSS tradicional**. Sin backend,
sin base de datos, sin dependencias innecesarias.

## Qué es este proyecto

Un sitio informativo y comercial de una sola página que presenta el negocio, sus
servicios (Inteligencia Artificial, Automatizaciones, Landing Pages, Ebooks Digitales y
Productos Digitales) y permite que los potenciales clientes se contacten por WhatsApp,
teléfono, correo o redes sociales.

## Requisitos

- [Node.js](https://nodejs.org/) versión 18 o superior (incluye `npm`).
  - Para instalarlo, descargá el instalador desde nodejs.org y seguí los pasos según
    tu sistema operativo (Windows, macOS o Linux). Podés verificar la instalación con:

    ```bash
    node -v
    npm -v
    ```

## Instalación

Dentro de la carpeta del proyecto, instalá las dependencias:

```bash
npm install
```

## Desarrollo

Levantar el servidor de desarrollo (con recarga automática):

```bash
npm run dev
```

Por defecto queda disponible en `http://localhost:5173`.

## Build de producción

Generar la versión final optimizada dentro de la carpeta `dist`:

```bash
npm run build
```

Previsualizar esa build localmente:

```bash
npm run preview
```

## Despliegue en Vercel

1. Subí el proyecto a un repositorio (GitHub, GitLab o Bitbucket) o importalo
   directamente desde tu computadora en [vercel.com](https://vercel.com/).
2. Al crear el proyecto en Vercel, configurá:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
3. Confirmá y desplegá. Vercel detecta automáticamente que es un proyecto Vite.

## Dónde modificar cada cosa

- **Textos y contenido (servicios, beneficios, nosotros, datos de contacto):**
  `src/App.jsx`. Ahí están definidas constantes como `WHATSAPP_NUMBER`, `EMAIL`,
  `PHONE_DISPLAY`, `ADDRESS`, los arreglos `SERVICES` y `BENEFITS`, y el texto de cada
  sección.
- **Colores, tipografía, espaciados y estilos generales:** `src/styles.css`, en las
  variables definidas dentro de `:root` (por ejemplo `--blue`, `--celeste`, `--dark`,
  `--bg`).
- **Título, descripción SEO y favicon:** `index.html` y `public/favicon.svg`.
- **Datos de instalación de dependencias:** `package.json`.

## Estructura del proyecto

```
mi-negocio/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Contacto mostrado en el sitio

- WhatsApp / Teléfono: +54 386 546 8239
- Correo: nmtech.solutionstuc@gmail.com
- Dirección: Italia 610, San Miguel de Tucumán
- TikTok: @njmartinez98
