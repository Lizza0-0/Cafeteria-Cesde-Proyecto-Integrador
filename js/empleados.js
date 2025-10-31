import Empleado from "./empleado.js";

function calcularAnios(fecha) {
    const hoy = new Date(); // Obtiene la fecha actual
    const fechaNacimiento = new Date(fecha); // Convierte la fecha proporcionada en un objeto Date

    let diferencia = hoy - fechaNacimiento; // Calcula la diferencia en milisegundos
    let anios = diferencia / (1000 * 60 * 60 * 24 * 365.25); // Convierte los milisegundos a años, considerando los años bisiestos

    return Math.floor(anios); // Devuelve los años completos transcurridos
}

function mostrarError(idInput, mensaje) {
    const input = document.getElementById(idInput);
    const errorSpan = document.getElementById(`error-${idInput}`);
    
    if (errorSpan) {
        errorSpan.textContent = mensaje;
        errorSpan.classList.add('show');
    }
    if (input) {
        input.classList.add('error');
    }
}

function limpiarError(idInput) {
    const input = document.getElementById(idInput);
    const errorSpan = document.getElementById(`error-${idInput}`);
    
    if (errorSpan) {
        errorSpan.textContent = '';
        errorSpan.classList.remove('show');
    }
    if (input) {
        input.classList.remove('error');
    }
}

// Gestor de empleados
class GestorEmpleados {
    constructor() {
        this.empleados = this.cargarEmpleados();
    }
    agregarEmpleado(empleado) {
        console.log(empleado);        
        this.empleados.push(empleado);
        this.guardarEmpleados();
        this.renderListaEmpleados();
    }
    guardarEmpleados() {
        localStorage.setItem('empleados_cafeteria.json', JSON.stringify(this.empleados));
    }
    cargarEmpleados() {
        const data = localStorage.getItem('empleados_cafeteria.json');
        return data ? JSON.parse(data) : [];
    }
    renderListaEmpleados() {
        const lista = document.getElementById('lista-empleados');
        if (!lista) return;
        if (this.empleados.length === 0) {
            lista.innerHTML = '<p class="no-empleados">No hay empleados registrados.</p>';
            return;
        }
        lista.innerHTML = this.empleados.map(emp => `
            <div class="empleado-card">
                <h3>${emp.nombres} ${emp.apellidos}</h3>
                <p><strong>Documento:</strong> ${emp.numDocumento}</p>
                <p><strong>Cargo:</strong> ${emp.cargo}</p>
            </div>
        `).join('');
    }
}

// Inicialización didáctica
const gestorEmpleados = new GestorEmpleados();
gestorEmpleados.renderListaEmpleados();

// Conectar el formulario de registro
const form = document.getElementById('form-empleado');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        limpiarError('fecha-nacimiento');
        const nombres = document.getElementById('emp-nombres').value.trim();
        const apellidos = document.getElementById('emp-apellidos').value.trim();
        const documento = document.getElementById('emp-documento').value.trim();
        const cargo = document.getElementById('emp-cargo').value.trim();
        const correoElectronico =  document.getElementById('emp-email').value.trim();
        const telefono =  document.getElementById('emp-telefono').value.trim();
        const fechaNacimiento = document.getElementById('emp-fecha-nacimiento').value
        const fechaIngreso = document.getElementById('emp-fecha-ingreso').value
        const estado = document.getElementById('emp-estado').value
        
        if(calcularAnios(fechaNacimiento)<18){
            mostrarError('fecha-nacimiento', 'Debe ser mayor de 18 años')
        } else {
            gestorEmpleados.agregarEmpleado(new Empleado(nombres,apellidos,documento,fechaNacimiento,correoElectronico,
                telefono,null,cargo,fechaIngreso,estado
            ))
            form.reset();
        }        
    });
}

function mostrarSeccion(seccion) {
    const registro = document.getElementById('seccion-registro');
    const lista = document.getElementById('seccion-lista');
    const btns = document.querySelectorAll('.nav-btn');
    if (seccion === 'registro') {
        registro.style.display = 'block';
        lista.style.display = 'none';
        btns[0].classList.add('active');
        btns[1].classList.remove('active');
    } else {
        registro.style.display = 'none';
        lista.style.display = 'block';
        btns[0].classList.remove('active');
        btns[1].classList.add('active');
        gestorEmpleados.renderListaEmpleados();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const btnRegistrar = document.getElementById('registrar-empleado-boton');
    const btnLista = document.getElementById('lista-empleados-boton');
    
    if (btnRegistrar) {
        btnRegistrar.addEventListener('click', () => mostrarSeccion('registro'));
    }
    
    if (btnLista) {
        btnLista.addEventListener('click', () => mostrarSeccion('lista'));
    }
});
