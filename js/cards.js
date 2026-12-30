export function carta(proyecto) {
    const { titulo, tipo, tecnologias, link, github } = proyecto;
    const ficha = document.createElement('article');
    ficha.className = 'card';
    ficha.innerHTML = `
        <div class="front-face" aria-hidden="true">
            <div class="contents front">
                <p></p>
                <p class="bottom-bar"></p>
                <span></span>
            </div>
        </div>
        <div class="back-face">
            <div class="contents back">
                <h3></h3>
                <p class="card-type"></p>
                <ul></ul>
                <div class="icons"></div>
            </div>
        </div>`;

    ficha.querySelector('.front p').textContent = titulo;
    ficha.querySelector('.front span').textContent = tipo;
    ficha.querySelector('h3').textContent = titulo;
    ficha.querySelector('.card-type').textContent = tipo;
    const lista = ficha.querySelector('ul');
    for (const tecnologia of tecnologias.slice(0, 4)) {
        const elemento = document.createElement('li');
        elemento.textContent = tecnologia;
        lista.append(elemento);
    }

    const acciones = ficha.querySelector('.icons');
    const detalle = new URL('infoPortafolio.html', document.baseURI);
    detalle.searchParams.set('titulo', titulo);
    acciones.append(crearEnlace('Ver ficha', detalle.href, titulo));
    if (link) {
        acciones.append(crearEnlace('Demo', link, titulo, true));
    }
    if (github) {
        acciones.append(crearEnlace('Código', github, titulo, true));
    }
    return ficha;
}

function crearEnlace(texto, url, titulo, externo = false) {
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.textContent = texto;
    enlace.setAttribute('aria-label', texto + ' · ' + titulo);
    if (externo) {
        enlace.target = '_blank';
        enlace.rel = 'noopener noreferrer';
    }
    return enlace;
}
