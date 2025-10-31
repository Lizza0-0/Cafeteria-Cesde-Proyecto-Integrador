import Persona from "./persona.js";


class Cliente extends Persona{
    constructor(nombres,apellidos,numDocumento,fechaNacimiento,correoElectronico,telefono,
        clienteID = null,tipoDocumento,genero,telefonoSecundario,rolInstitucion,descuentoAplicable){
            super(nombres,apellidos,numDocumento,fechaNacimiento,correoElectronico,telefono)
            this.clienteID = clienteID || this.generarID()
            this.tipoDocumento = tipoDocumento
            this.genero = genero
            this.telefonoSecundario = telefonoSecundario
            this.rolInstitucion = rolInstitucion
            this.descuentoAplicable = descuentoAplicable
        }

    generarID(){
        const base_clientes = JSON.parse(localStorage.getItem('clientes_cafeteria.json'))
        if(base_clientes.length==0){
            return 1
        } else {
            return Math.max(...base_clientes.map(user => user.clienteID))+1
        }
    }
}   

export default Cliente