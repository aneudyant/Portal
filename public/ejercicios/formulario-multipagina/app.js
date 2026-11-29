const form = document.getElementById('formMultipagina');
const alerta = document.getElementById('alerta');
const cuerpoTabla = document.getElementById('cuerpoTabla');

function mostrarPaso(numeroPaso) {
    document.querySelectorAll('.pagina-paso').forEach(p => p.classList.add('oculto'));
    document.getElementById(`paso-${numeroPaso}`).classList.remove('oculto');

    for (let i = 1; i <= 3; i++) {
        const ind = document.getElementById(`ind-${i}`);
        ind.classList.remove('activo', 'completado');
        if (i < numeroPaso) ind.classList.add('completado');
        if (i === numeroPaso) ind.classList.add('activo');
    }

    if (numeroPaso === 3) {
        actualizarResumen();
    }
}

function validarPaso(numeroPaso) {
    const pasoActual = document.getElementById(`paso-${numeroPaso}`);
    const inputs = pasoActual.querySelectorAll('input[required], select[required]');
    for (const input of inputs) {
        if (!input.checkValidity()) {
            input.reportValidity();
            return false;
        }
    }
    return true;
}

function siguientePaso(pasoActual) {
    if (!validarPaso(pasoActual)) return;
    mostrarPaso(pasoActual + 1);
}

function anteriorPaso(pasoActual) {
    mostrarPaso(pasoActual - 1);
}

function actualizarResumen() {
    const nombres = document.getElementById('nombres').value.trim();
    const apellidos = document.getElementById('apellidos').value.trim();
    const cedula = document.getElementById('cedula').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const telefono = document.getElementById('telefono').value.trim();

    document.getElementById('resumenDatos').innerHTML = `
        <strong>Resumen previo al envío:</strong><br>
        Nombre: ${nombres} ${apellidos} | Cédula: ${cedula}<br>
        Correo: ${correo} | Teléfono: ${telefono}
    `;
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    alerta.classList.add('oculto');

    const datos = {
        nombres: document.getElementById('nombres').value.trim(),
        apellidos: document.getElementById('apellidos').value.trim(),
        cedula: document.getElementById('cedula').value.trim(),
        correo: document.getElementById('correo').value.trim(),
        telefono: document.getElementById('telefono').value.trim(),
        carrera: document.getElementById('carrera').value,
        observaciones: document.getElementById('observaciones').value.trim()
    };

    try {
        const res = await fetch('/api/formulario', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        const respuesta = await res.json();

        if (!res.ok) {
            mostrarAlerta(respuesta.mensaje || 'Error al guardar', 'err');
            return;
        }

        mostrarAlerta(respuesta.mensaje, 'ok');
        form.reset();
        mostrarPaso(1);
        cargarRegistros();
    } catch (error) {
        mostrarAlerta('Error de conexión con el servidor', 'err');
    }
});

function mostrarAlerta(texto, tipo) {
    alerta.textContent = texto;
    alerta.className = `alerta ${tipo}`;
}

async function cargarRegistros() {
    try {
        const res = await fetch('/api/formulario');
        const registros = await res.json();

        if (registros.length === 0) {
            cuerpoTabla.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay registros todavía</td></tr>';
            return;
        }

        cuerpoTabla.innerHTML = registros.map(r => `
            <tr>
                <td>${r.id}</td>
                <td>${r.nombres} ${r.apellidos}</td>
                <td>${r.cedula}</td>
                <td>${r.correo}</td>
                <td>${r.telefono}</td>
                <td>${r.carrera}</td>
            </tr>
        `).join('');
    } catch (error) {
        cuerpoTabla.innerHTML = '<tr><td colspan="6" style="text-align:center;">Error al cargar datos</td></tr>';
    }
}

cargarRegistros();