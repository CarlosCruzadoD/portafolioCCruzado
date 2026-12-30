# Portafolio de Carlos Cruzado

Portafolio profesional de Carlos Cruzado, analista programador y desarrollador full stack con énfasis en PHP, Laravel y Vue 3. Incluye su experiencia profesional, formación, proyectos y un enlace para descargar el CV.

## Proyectos

1. **Biblioteca Virtual**. Aplicación para guardar y consultar libros en PDF, desarrollada con React, Node.js, Express y MySQL.
2. **Dashboard Librería El Amauta**. Proyecto universitario con un panel de estadísticas, controladores REST y validaciones en Spring Boot.
3. **Cuentos Históricos**. Sitio de cuentos con navegación por teclado y narración en audio.
4. **Landing Page IE**. Sitio informativo para una institución educativa, desarrollado con Astro.
5. **Tienda Martita**. Aplicación de escritorio en Java y MySQL para gestionar ventas, productos y usuarios.

## Cómo abrirlo en local

Desde la raíz del repositorio, inicia un servidor estático con Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abre [el portafolio en localhost](http://localhost:8000/) para probar el menú, las fichas de proyectos y la descarga del CV. El sitio utiliza HTML, CSS y JavaScript sin un paso de compilación. El servidor HTTP permite que el navegador cargue el catálogo de `src/proyectos.json`.
