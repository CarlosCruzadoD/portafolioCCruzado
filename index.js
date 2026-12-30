import { carta } from './js/cards.js';
import { activarMenu } from './js/menu.js';
import { cargarProyectos } from './js/proyectos.js';

activarMenu();

const listado = document.querySelector('.cards-portfolio');
const estadoProyectos = document.getElementById('projects-status');

cargarProyectos()
    .then(proyectos => {
        listado.append(...proyectos.map(carta));
    })
    .catch(error => {
        console.error(error);
        estadoProyectos.textContent = 'No se pudieron cargar los proyectos.';
    });

const botonPerfil = document.getElementById('btn-about-me');
const botonHabilidades = document.getElementById('btn-about-education');
const perfil = document.getElementById('perfil');
const habilidades = document.getElementById('habilidades');
const imagenPerfil = document.querySelector('.img-about');

function mostrarHabilidades(activas) {
    botonPerfil.classList.toggle('btn-focus', !activas);
    botonPerfil.setAttribute('aria-pressed', String(!activas));
    botonHabilidades.classList.toggle('btn-focus', activas);
    botonHabilidades.setAttribute('aria-pressed', String(activas));
    perfil.classList.toggle('invisible', activas);
    habilidades.classList.toggle('invisible', !activas);
    imagenPerfil.src = activas ? 'src/img/image/educationSVG.svg' : 'src/img/image/aboutSVG.svg';
}

mostrarHabilidades(localStorage.getItem('about') === 'habilidades');
botonPerfil.addEventListener('click', () => {
    mostrarHabilidades(false);
    localStorage.setItem('about', 'sobremi');
});
botonHabilidades.addEventListener('click', () => {
    mostrarHabilidades(true);
    localStorage.setItem('about', 'habilidades');
});

const observador = new IntersectionObserver(entradas => {
    for (const entrada of entradas) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('unset');
            observador.unobserve(entrada.target);
        }
    }
});
document.querySelectorAll('[data-animation]').forEach(elemento => observador.observe(elemento));

const cabecera = document.getElementById('header');
const enlacesMenu = [...cabecera.querySelectorAll('a[href^="#"]')];
const secciones = [...new Set(enlacesMenu.map(enlace => enlace.hash))]
    .map(hash => document.querySelector(hash));

function actualizarNavegacion() {
    cabecera.classList.toggle('sticky', window.scrollY > 500);
    const limite = cabecera.offsetHeight + 110;
    const actual = secciones.findLast(seccion => seccion.getBoundingClientRect().top <= limite) ?? secciones[0];

    for (const enlace of enlacesMenu) {
        if (enlace.hash === '#' + actual.id) {
            enlace.setAttribute('aria-current', 'location');
        } else {
            enlace.removeAttribute('aria-current');
        }
    }
}

window.addEventListener('scroll', actualizarNavegacion, { passive: true });
window.addEventListener('resize', actualizarNavegacion);
actualizarNavegacion();
