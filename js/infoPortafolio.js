import { activarMenu } from './menu.js';
import { cargarProyectos } from './proyectos.js';

activarMenu();

const estado = document.getElementById('project-status');
const ficha = document.querySelector('.proyecto');
const tituloBuscado = new URLSearchParams(window.location.search).get('titulo') ?? '';

function configurarEnlace(selector, url) {
    if (url) {
        const enlace = ficha.querySelector(selector);
        enlace.href = url;
        enlace.hidden = false;
    }
}

try {
    const proyectos = await cargarProyectos();
    const proyecto = proyectos.find(({ titulo }) =>
        titulo.localeCompare(tituloBuscado, 'es', { sensitivity: 'base' }) === 0
    );

    if (proyecto) {
        document.title = proyecto.titulo + ' · Carlos Cruzado';
        ficha.querySelector('h1').textContent = proyecto.titulo;
        ficha.querySelector('.titulo span').textContent = proyecto.tipo;
        ficha.querySelector('.descripcion p').textContent = proyecto.descripcion;

        const tecnologias = ficha.querySelector('.tecnologias-container ul');
        for (const tecnologia of proyecto.tecnologias) {
            const elemento = document.createElement('li');
            elemento.textContent = tecnologia;
            tecnologias.append(elemento);
        }

        const capturas = ficha.querySelector('.imagenes-evidencia');
        for (const { src, alt } of proyecto.imagen) {
            const imagen = document.createElement('img');
            imagen.src = src;
            imagen.alt = alt;
            imagen.loading = 'lazy';
            capturas.append(imagen);
        }

        configurarEnlace('.link-pag', proyecto.link);
        configurarEnlace('.link-cod', proyecto.github);
        ficha.querySelector('.links').hidden = !proyecto.link && !proyecto.github;
        ficha.hidden = false;
        estado.hidden = true;
    } else {
        estado.textContent = 'No se encontró el proyecto.';
    }
} catch (error) {
    console.error(error);
    estado.textContent = 'No se pudo cargar el proyecto.';
}
