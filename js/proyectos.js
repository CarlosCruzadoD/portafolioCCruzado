export async function cargarProyectos() {
    const respuesta = await fetch(new URL('../src/proyectos.json', import.meta.url));
    if (!respuesta.ok) {
        throw new Error('No se pudo cargar el archivo de proyectos.');
    }
    return respuesta.json();
}
