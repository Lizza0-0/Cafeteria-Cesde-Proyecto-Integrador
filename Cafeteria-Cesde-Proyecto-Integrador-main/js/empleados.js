
// Clase base para una persona
class Persona {
    constructor(nombres, apellidos, documento) {
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.documento = documento;
    }
}

// Clase para empleados, hereda de Persona
class Empleado extends Persona {
    constructor(nombres, apellidos, documento, cargo) {
        super(nombres, apellidos, documento);
        this.cargo = cargo;
    }
}



// Gestor de empleados
class GestorEmpleados {
    constructor() {
        this.empleados = [];
    }
    agregarEmpleado(empleado) {
        this.empleados.push(empleado);
    }
    mostrarEmpleados() {
        this.empleados.forEach(emp => {
            console.log(emp);
        });
    }
}

// Inicialización didáctica
const gestorEmpleados = new GestorEmpleados();
gestorEmpleados.agregarEmpleado(new Empleado('Juan', 'Pérez', '123', 'Cajero'));
gestorEmpleados.agregarEmpleado(new Empleado('Ana', 'Gómez', '456', 'Barista'));
gestorEmpleados.mostrarEmpleados();

    