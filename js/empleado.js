import Persona from "./persona.js";

class Empleado extends Persona{
    constructor(nombres,apellidos,numDocumento,fechaNacimiento,correoElectronico,telefono,
        empleadoID = null,cargo,fechaIngreso,estado){
            super(nombres,apellidos,numDocumento,fechaNacimiento,correoElectronico,telefono)
            this.empleadoID = empleadoID || this.generarID()
            this.cargo = cargo
            this.fechaIngreso = fechaIngreso
            this.estado = estado
        }
    generarID(){
        const base_empleados = JSON.parse(localStorage.getItem('empleados_cafeteria.json'))
        if(base_empleados.length==0){
            return 1
        } else {
            return Math.max(...base_empleados.map(user => user.empleadoID))+1
        }
    }
}

export default Empleado