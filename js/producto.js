
class Producto {
    constructor(productoID = null, nombre, descripcion, precio, categoria, imagen = '') {
        this.productoID = productoID | this.generarID();
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.categoria = categoria;
        this.imagen = imagen;
    }
    generarID(){
        const base_empleados = JSON.parse(localStorage.getItem('productos_cafeteria.json'))
        if(base_empleados.length==0){
            return 1
        } else {
            return Math.max(...base_empleados.map(user => user.productoID))+1
        }
    }
}

export default Producto