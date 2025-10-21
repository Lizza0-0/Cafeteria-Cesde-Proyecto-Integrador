// Clase base Producto
// Representa un producto de la cafetería
class Producto {
    constructor(id, nombre, descripcion, precio, categoria) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.categoria = categoria;
    }
}

// Clase para gestionar productos
class GestorProductos {
    // Muestra los productos en el HTML de forma visual y agradable
    renderizarCatalogo() {
        const contenedor = document.getElementById('catalogo-productos');
        if (!contenedor) return;
        contenedor.innerHTML = '';
        let productosFiltrados = this.productos;
        if (this.filtroActual !== 'todos') {
            productosFiltrados = productosFiltrados.filter(p => p.categoria === this.filtroActual);
        }
        // Mostrar cada producto como una tarjeta visual y agradable
        productosFiltrados.forEach(producto => {
            const div = document.createElement('div');
            div.className = 'producto-card';
            div.innerHTML = `
                <div class="producto-imagen" style="background:#f8f9fa;height:120px;display:flex;align-items:center;justify-content:center;border-radius:8px 8px 0 0;">
                    <span style="font-size:2.5rem;">🍽️</span>
                </div>
                <div class="producto-info" style="padding:1rem;">
                    <h3 style="margin:0 0 0.5rem 0;font-size:1.2rem;">${producto.nombre}</h3>
                    <p style="margin:0 0 0.5rem 0;color:#555;">${producto.descripcion}</p>
                    <p style="margin:0 0 1rem 0;font-weight:bold;">Precio: $${producto.precio}</p>
                    <button style="background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;" onclick="window.gestorProductos.agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
                </div>
            `;
            contenedor.appendChild(div);
        });
    }
    constructor() {
        // Lista de productos didáctica y variada
        this.productos = [
            new Producto(1, 'Café Espresso', 'Café espresso clásico, intenso y aromático', 2500, 'cafe'),
            new Producto(2, 'Café Latte', 'Café espresso con leche vaporizada', 3500, 'cafe'),
            new Producto(3, 'Café Americano', 'Café suave y filtrado, ideal para cualquier momento', 2800, 'cafe'),
            new Producto(4, 'Capuccino', 'Café espresso con leche y espuma', 3700, 'cafe'),
            new Producto(5, 'Té Verde', 'Té verde natural, antioxidante y refrescante', 2200, 'bebidas'),
            new Producto(6, 'Jugo de Naranja', 'Jugo natural recién exprimido', 3000, 'bebidas'),
            new Producto(7, 'Croissant de Mantequilla', 'Croissant clásico de mantequilla', 3200, 'pasteleria'),
            new Producto(8, 'Muffin de Chocolate', 'Muffin esponjoso con trozos de chocolate', 2900, 'pasteleria'),
            new Producto(9, 'Galleta Artesanal', 'Galleta casera de avena y pasas', 1800, 'pasteleria'),
            new Producto(10, 'Sandwich de Pollo', 'Sandwich con pollo y vegetales', 5000, 'desayunos'),
            new Producto(11, 'Wrap Vegetariano', 'Wrap de vegetales frescos y hummus', 4800, 'desayunos'),
            new Producto(12, 'Arepa con Queso', 'Arepa tradicional rellena de queso', 3500, 'desayunos'),
        ];
        this.filtroActual = 'todos';
        this.configurarEventos();
        this.renderizarCatalogo();
    }

    // Configura los eventos de filtro
    configurarEventos() {
        document.querySelectorAll('.filtro-categoria').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filtrarPorCategoria(e.target.dataset.categoria);
            });
        });
    }

    // Cambia el filtro de categoría
    filtrarPorCategoria(categoria) {
        this.filtroActual = categoria;
        this.renderizarCatalogo();
    }
    // Carrito de compras didáctico
    carrito = [];

    // Agrega un producto al carrito
    agregarAlCarrito(id) {
        const producto = this.productos.find(p => p.id === id);
        if (producto) {
            this.carrito.push(producto);
            this.actualizarCarritoUI();
        }
    }

    // Actualiza el contador y muestra el modal del carrito
    actualizarCarritoUI() {
        document.getElementById('carrito-contador').textContent = this.carrito.length;
        this.renderizarCarrito();
    }

    // Renderiza el contenido del carrito en el modal
    renderizarCarrito() {
        const lista = document.getElementById('carrito-lista');
        if (!lista) return;
        lista.innerHTML = '';
        let total = 0;
        this.carrito.forEach((producto, idx) => {
            total += producto.precio;
            const div = document.createElement('div');
            div.className = 'carrito-item';
            div.innerHTML = `
                <span>${producto.nombre}</span>
                <span>$${producto.precio}</span>
                <button style="margin-left:10px;" onclick="window.gestorProductos.eliminarDelCarrito(${idx})">❌</button>
            `;
            lista.appendChild(div);
        });
        document.getElementById('carrito-total').textContent = 'Total: $' + total;
    }

    // Elimina un producto del carrito
    eliminarDelCarrito(idx) {
        this.carrito.splice(idx, 1);
        this.actualizarCarritoUI();
    }

    // Procesa la venta y redirige a facturación
    procesarVenta() {
        if (this.carrito.length === 0) {
            alert('No hay productos en el carrito.');
            return;
        }
        // Obtener método de pago seleccionado
        const metodoPago = document.getElementById('metodo-pago').value || 'Efectivo';
        // Guardar productos y método de pago en localStorage
        localStorage.setItem('venta_actual', JSON.stringify({ productos: this.carrito, metodoPago }));
        this.carrito = [];
        this.actualizarCarritoUI();
        document.getElementById('modal-carrito').style.display = 'none';
        window.location.href = 'factura.html';
    }
}

// Inicializar gestor de productos cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    window.gestorProductos = new GestorProductos();
    // Abrir modal carrito al hacer clic en el ícono
    document.getElementById('carrito-menu').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('modal-carrito').style.display = 'flex';
        window.gestorProductos.renderizarCarrito();
    });
    // Cerrar modal carrito
    document.getElementById('btn-cerrar-carrito').addEventListener('click', function() {
        document.getElementById('modal-carrito').style.display = 'none';
    });
    // Procesar venta
    document.getElementById('btn-procesar-venta').addEventListener('click', function() {
        window.gestorProductos.procesarVenta();
    });
});
