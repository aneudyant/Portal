const inputCedula = document.getElementById('cedula');
const formCedula = document.getElementById('formCedula');
const cajaResultado = document.getElementById('resultado');
const btnLimpiar = document.getElementById('btnLimpiar');

inputCedula.addEventListener('input', function () {
    let numeros = this.value.replace(/\D/g, '').slice(0, 11);

    if (numeros.length > 10) {
        this.value = `${numeros.slice(0, 3)}-${numeros.slice(3, 10)}-${numeros.slice(10)}`;
    } else if (numeros.length > 3) {
        this.value = `${numeros.slice(0, 3)}-${numeros.slice(3)}`;
    } else {
        this.value = numeros;
    }
})

formCedula.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const evaluacion = analizarCedulaDominicana(inputCedula.value);

    if (!evaluacion.formatoCorrecto) {
        cajaResultado.className = 'resultado invalido';
        cajaResultado.innerHTML = `<strong>Cedula INVALIDA:</strong> ${evaluacion.mensaje}`;
        return;
    }

    if (evaluacion.esValida) {
        cajaResultado.className = 'resultado valido';
        cajaResultado.innerHTML = `
            <strong>Cedula VALIDA</strong><br>
            Cedula evaluada: ${evaluacion.cedulaFormateada}<br>
            Digito verificador: ${evaluacion.digitoReal} (Coincide con el cálculo)
        `;
    } else {
        cajaResultado.className = 'resultado invalido';
        cajaResultado.innerHTML = `
            <strong>Cedula INVALIDA</strong><br>
            Cédula evaluada: ${evaluacion.cedulaFormateada}<br>
            Dígito ingresado: ${evaluacion.digitoReal} | Dígito esperado: ${evaluacion.digitoCalculado}
        `;
    }
});

btnLimpiar.addEventListener('click', function () {
    inputCedula.value = '';
    cajaResultado.className = 'resultado';
    cajaResultado.innerHTML = '';
    inputCedula.focus();
});

function analizarCedulaDominicana(cedula) {
    const limpia = cedula.replace(/[-\s]/g, '');

    if (!/^\d{11}$/.test(limpia)) {
        return {
            formatoCorrecto: false,
            mensaje: 'Debe ingresar exactamente 11 digitos numericos.'
        };
    }

    if (limpia === '00000000000') {
        return {
            formatoCorrecto: false,
            mensaje: 'La cedula no puede estar compuesta solo por ceros.'
        };
    }

    const multiplicadores = [1, 2, 1, 2, 1, 2, 1, 2, 1, 2];
    let suma = 0;

    for (let i = 0; i < 10; i++) {
        let producto = parseInt(limpia[i], 10) * multiplicadores[i];
        if (producto >= 10) {
            producto = Math.floor(producto / 10) + (producto % 10);
        }
        suma += producto;
    }

    const digitoCalculado = (10 - (suma % 10)) % 10;
    const digitoReal = parseInt(limpia[10], 10);
    const cedulaFormateada = `${limpia.slice(0, 3)}-${limpia.slice(3, 10)}-${limpia.slice(10)}`;

    return {
        formatoCorrecto: true,
        esValida: digitoCalculado === digitoReal,
        cedulaFormateada,
        digitoReal,
        digitoCalculado
    };
}