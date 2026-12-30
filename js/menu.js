export function activarMenu() {
    const abrir = document.querySelector('.btn-menu');
    const cerrar = document.querySelector('.btn-close-menu');
    const menu = document.getElementById('menu');
    const ultimoEnlace = menu.querySelector('li:last-child a');
    const escritorio = window.matchMedia('(min-width: 720px)');

    function mostrarMenu(abierto) {
        abrir.setAttribute('aria-expanded', String(abierto));
        menu.classList.toggle('menu-start', abierto);
        menu.classList.toggle('menu-end', !abierto);
        menu.inert = !abierto;
        document.body.classList.toggle('menu-abierto', abierto);
    }

    function cerrarYVolver() {
        mostrarMenu(false);
        abrir.focus();
    }

    abrir.addEventListener('click', () => {
        mostrarMenu(true);
        cerrar.focus();
    });
    cerrar.addEventListener('click', cerrarYVolver);
    menu.addEventListener('click', evento => {
        if (evento.target.closest('a')) {
            mostrarMenu(false);
        }
    });
    menu.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') {
            cerrarYVolver();
        }
        if (evento.key === 'Tab' && evento.shiftKey && document.activeElement === cerrar) {
            evento.preventDefault();
            ultimoEnlace.focus();
        }
        if (evento.key === 'Tab' && !evento.shiftKey && document.activeElement === ultimoEnlace) {
            evento.preventDefault();
            cerrar.focus();
        }
    });
    escritorio.addEventListener('change', evento => {
        if (evento.matches) {
            mostrarMenu(false);
        }
    });
}
