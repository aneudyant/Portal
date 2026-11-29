const formLogin = document.getElementById('formLogin');
const mensajeError = document.getElementById('mensajeError');

formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();
    mensajeError.classList.add('oculto');

    const usuario = document.getElementById('usuario').value.trim();
    const password = document.getElementById('password').value.trim();

    try {
        const respuesta = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario, password })
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            mensajeError.textContent = datos.mensaje || 'Error al iniciar sesión';
            mensajeError.classList.remove('oculto');
            return;
        }

        window.location.href = '/index.html';
    } catch (error) {
        mensajeError.textContent = 'No se pudo conectar con el servidor';
        mensajeError.classList.remove('oculto');
    }
});