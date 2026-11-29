const menuDinamico = document.getElementById('menuDinamico');
const nombreUsuario = document.getElementById('nombreUsuario');
const btnLogout = document.getElementById('btnLogout');
const pantallaBienvenida = document.getElementById('pantallaBienvenida');
const visorEjercicio = document.getElementById('visorEjercicio');

async function cargarUsuario() {
    const res = await fetch('/api/auth/usuario');
    if (!res.ok) {
        window.location.href = '/login.html';
        return;
    }
    const data = await res.json();
    nombreUsuario.textContent = data.nombre_completo;
}

async function cargarMenu() {
    const res = await fetch('/api/menu');
    if (!res.ok) return;

    const opciones = await res.json();
    menuDinamico.innerHTML = '';

    opciones.forEach(opcion => {
        const li = document.createElement('li');
        li.classList.add('menu-item');

        if (opcion.submenus && opcion.submenus.length > 0) {
            li.classList.add('tiene-submenu');

            const botonPadre = document.createElement('button');
            botonPadre.classList.add('menu-link');
            botonPadre.textContent = `${opcion.titulo} ▾`;
            li.appendChild(botonPadre);

            const ulSub = document.createElement('ul');
            ulSub.classList.add('submenu-lista');

            opcion.submenus.forEach(sub => {
                const liSub = document.createElement('li');
                const enlaceSub = document.createElement('a');
                enlaceSub.href = '#';
                enlaceSub.textContent = sub.titulo;
                enlaceSub.addEventListener('click', (e) => {
                    e.preventDefault();
                    abrirEjercicio(sub.ruta, enlaceSub);
                });
                liSub.appendChild(enlaceSub);
                ulSub.appendChild(liSub);
            });

            li.appendChild(ulSub);
        } else {
            const enlace = document.createElement('a');
            enlace.href = '#';
            enlace.classList.add('menu-link');
            enlace.textContent = opcion.titulo;
            enlace.addEventListener('click', (e) => {
                e.preventDefault();
                abrirEjercicio(opcion.ruta, enlace);
            });
            li.appendChild(enlace);
        }

        menuDinamico.appendChild(li);
    });
}

function abrirEjercicio(ruta, elementoActivo) {
    if (!ruta) return;

    document.querySelectorAll('.menu-link, .submenu-lista a').forEach(el => {
        el.classList.remove('activo');
    });
    elementoActivo.classList.add('activo');

    pantallaBienvenida.classList.add('oculto');
    visorEjercicio.classList.remove('oculto');
    visorEjercicio.src = ruta;
}

btnLogout.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login.html';
});

cargarUsuario();
cargarMenu();