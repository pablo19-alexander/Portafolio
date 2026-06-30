# Portafolio — Pablo Alexander Salazar

Portafolio personal de **Pablo Alexander Salazar Sánchez**, Ingeniero de Software Full-Stack (.NET · React · Angular). Construido con **Vite + React**.

## Estructura

```
portafolio/
├── public/                 # Estáticos servidos en la raíz
│   ├── Pablo-Salazar-CV.pdf #  ← tu CV (descargable)
│   └── favicon.svg
├── src/
│   ├── components/         # Navbar, Hero, About, Projects, Stack, Experience, Education, Contact, Footer
│   ├── data/              # Contenido editable: projects, experience, education, stack
│   ├── hooks/             # useReducedMotion, useScrolled
│   ├── styles/            # global.css (todos los estilos y animaciones)
│   ├── utils/             # richText (negritas con **texto**)
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Cómo correrlo en local

Necesitas Node.js 18+ instalado.

```bash
npm install      # instala dependencias (solo la primera vez)
npm run dev      # abre el sitio en http://localhost:5173
```

## Editar contenido

Casi todo el texto vive en `src/data/`:

- **Proyectos** → `src/data/projects.js`
- **Experiencia** → `src/data/experience.js`
- **Educación / diplomados** → `src/data/education.js`
- **Stack** → `src/data/stack.js`

Para poner una palabra en **negrita** dentro de una descripción, escríbela entre dobles asteriscos: `**palabra**`.

Los colores y animaciones están en `src/styles/global.css`.

## Desplegar en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repo.
3. Vercel detecta Vite automáticamente:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Deploy.** Listo.

El CV queda accesible en `tu-dominio.vercel.app/Pablo-Salazar-CV.pdf`.
