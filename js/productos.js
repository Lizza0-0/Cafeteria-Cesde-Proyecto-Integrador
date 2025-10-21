// Clase base Producto
// Representa un producto de la cafetería
class Producto {
    constructor(id, nombre, descripcion, precio, categoria, stock = 0, imagen = '') {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
        this.imagen = imagen;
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
        productosFiltrados.forEach(producto => {
            const div = document.createElement('div');
            div.className = 'producto-card';
                const imagenSrc = producto.imagen || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg==';
                div.innerHTML = `
                <div class="producto-imagen" style="height:120px;border-radius:8px 8px 0 0;overflow:hidden;">
                    <img src="${imagenSrc}" alt="${producto.nombre}" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg=='">
                </div>
                <div class="producto-info" style="padding:1rem;">
                    <h3 style="margin:0 0 0.5rem 0;font-size:1.2rem;">${producto.nombre}</h3>
                    <p style="margin:0 0 0.5rem 0;color:#555;">${producto.descripcion}</p>
                    <p style="margin:0 0 0.5rem 0;font-weight:bold;">Precio: $${producto.precio}</p>
                    <p style="margin:0 0 1rem 0;color:#888;">Stock: ${producto.stock}</p>
                    <input type="number" min="1" max="${producto.stock}" value="1" id="cantidad-${producto.id}" style="width:60px;margin-right:8px;" ${producto.stock === 0 ? 'disabled' : ''} />
                    <button style="background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;" onclick="window.gestorProductos.agregarAlCarrito(${producto.id})" ${producto.stock === 0 ? 'disabled' : ''}>Agregar al Carrito</button>
                    <button style="background:#007bff;color:#fff;border:none;padding:0.5rem;border-radius:4px;cursor:pointer;margin-left:8px;" onclick="window.gestorProductos.editarProducto(${producto.id})" title="Editar producto">✏️</button>
                </div>
            `;
            contenedor.appendChild(div);
        });
    }
    constructor() {
        // Lista de productos con stock, categorías ampliadas e imágenes reales
        this.productos = [
            new Producto(1, 'Café Espresso', 'Café espresso clásico, intenso y aromático', 2500, 'cafe', 20, 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300&h=200&fit=crop'),
            new Producto(2, 'Café Latte', 'Café espresso con leche vaporizada', 3500, 'cafe', 15, 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&h=200&fit=crop'),
            new Producto(3, 'Café Americano', 'Café suave y filtrado, ideal para cualquier momento', 2800, 'cafe', 18, 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=300&h=200&fit=crop'),
            new Producto(4, 'Capuccino', 'Café espresso con leche y espuma', 3700, 'cafe', 10, 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300&h=200&fit=crop'),
            new Producto(5, 'Té Verde', 'Té verde natural, antioxidante y refrescante', 2200, 'bebidas', 12, 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=200&fit=crop'),
            new Producto(6, 'Jugo de Naranja', 'Jugo natural recién exprimido', 3000, 'bebidas', 14, 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=200&fit=crop'),
            new Producto(7, 'Croissant de Mantequilla', 'Croissant clásico de mantequilla', 3200, 'pasteleria', 8, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=200&fit=crop'),
            new Producto(8, 'Muffin de Chocolate', 'Muffin esponjoso con trozos de chocolate', 2900, 'pasteleria', 9, 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=300&h=200&fit=crop'),
            new Producto(9, 'Galleta Artesanal', 'Galleta casera de avena y pasas', 1800, 'pasteleria', 16, 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=200&fit=crop'),
            new Producto(10, 'Sandwich de Pollo', 'Sandwich con pollo y vegetales', 5000, 'desayunos', 7, 'https://images.unsplash.com/photo-1481070414801-51b21d254ee0?w=300&h=200&fit=crop'),
            new Producto(11, 'Wrap Vegetariano', 'Wrap de vegetales frescos y hummus', 4800, 'desayunos', 6, 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=300&h=200&fit=crop'),
            new Producto(12, 'Arepa con Queso', 'Arepa tradicional rellena de queso', 3500, 'desayunos', 11, 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=200&fit=crop'),
            // Nuevas categorías y productos
            new Producto(13, 'Brownie con Helado', 'Brownie tibio con bola de helado', 4200, 'postres', 10, 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300&h=200&fit=crop'),
            new Producto(14, 'Cheesecake', 'Cheesecake cremoso con salsa de frutos rojos', 4500, 'postres', 8, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=200&fit=crop'),
            new Producto(15, 'Tiramisu', 'Postre italiano con café y cacao', 4700, 'postres', 7, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop'),
            new Producto(16, 'Smoothie Verde', 'Batido de espinaca, manzana y piña', 3500, 'bebidas', 10, 'https://images.unsplash.com/photo-1553909489-cd47e9c6e4b3?w=300&h=200&fit=crop'),
            new Producto(17, 'Avocado Toast', 'Tostada de aguacate con semillas', 3800, 'desayunos', 9, 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=300&h=200&fit=crop'),
            new Producto(18, 'Wrap de Pollo', 'Wrap de pollo, lechuga y tomate', 5000, 'desayunos', 8, 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=300&h=200&fit=crop'),
        ];
        this.filtroActual = 'todos';
        this.clienteSeleccionado = null; // Inicializar propiedad
        this.configurarEventos();
        this.renderizarCatalogo();
        this.cargarCategoriasEnSelect(); // Cargar categorías al inicializar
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
        if (producto && producto.stock > 0) {
            const cantidadInput = document.getElementById(`cantidad-${id}`);
            let cantidad = cantidadInput ? parseInt(cantidadInput.value) : 1;
            if (isNaN(cantidad) || cantidad < 1) cantidad = 1;
            if (cantidad > producto.stock) cantidad = producto.stock;
            // Descontar stock y agregar al carrito
            producto.stock -= cantidad;
            this.carrito.push({ ...producto, cantidad });
            this.actualizarCarritoUI();
            this.renderizarCatalogo();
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
            total += producto.precio * (producto.cantidad || 1);
            const div = document.createElement('div');
            div.className = 'carrito-item';
            div.innerHTML = `
                <span>${producto.nombre} x${producto.cantidad || 1}</span>
                <span>$${producto.precio * (producto.cantidad || 1)}</span>
                <button style="margin-left:10px;" onclick="window.gestorProductos.eliminarDelCarrito(${idx})">❌</button>
            `;
            lista.appendChild(div);
        });
        document.getElementById('carrito-total').textContent = 'Total: $' + total;
    }

    // Elimina un producto del carrito
    eliminarDelCarrito(idx) {
        // Al eliminar, devolver el stock al producto
        const prod = this.carrito[idx];
        const original = this.productos.find(p => p.id === prod.id);
        if (original) {
            original.stock += prod.cantidad || 1;
        }
        this.carrito.splice(idx, 1);
        this.actualizarCarritoUI();
        this.renderizarCatalogo();
    }
    // Permite agregar productos desde un formulario simple
    agregarProductoManual(nombre, descripcion, precio, categoria, stock, imagen = '') {
        const nuevoId = this.productos.length ? Math.max(...this.productos.map(p => p.id)) + 1 : 1;
        this.productos.push(new Producto(nuevoId, nombre, descripcion, precio, categoria, stock, imagen));
        this.renderizarCatalogo();
        this.cargarCategoriasEnSelect(); // Actualizar select después de agregar producto
    }

    // Permite buscar productos por nombre o categoría
    buscarProductos(query) {
        query = query.toLowerCase();
        let resultados = this.productos.filter(p =>
            p.nombre.toLowerCase().includes(query) ||
            p.categoria.toLowerCase().includes(query)
        );
        return resultados;
    }

    // Permite editar un producto existente
    editarProducto(id) {
        const producto = this.productos.find(p => p.id === id);
        if (!producto) return;

        // Abrir modal y llenar con datos del producto
        const modal = document.getElementById('modal-producto');
        const titulo = document.getElementById('modal-titulo');
        const form = document.getElementById('form-producto');

        titulo.textContent = 'Editar Producto';
        document.getElementById('producto-nombre').value = producto.nombre;
        document.getElementById('producto-descripcion').value = producto.descripcion || '';
        document.getElementById('producto-precio').value = producto.precio;
        document.getElementById('producto-categoria').value = producto.categoria;
        document.getElementById('producto-imagen').value = producto.imagen || '';

        modal.style.display = 'flex';

        // Modificar el submit para actualizar en lugar de crear
        form.onsubmit = (e) => {
            e.preventDefault();
            const nombre = document.getElementById('producto-nombre').value;
            const descripcion = document.getElementById('producto-descripcion').value;
            const precio = parseInt(document.getElementById('producto-precio').value);
            const categoria = document.getElementById('producto-categoria').value;
            const imagen = document.getElementById('producto-imagen').value;

            if (nombre && precio && categoria) {
                producto.nombre = nombre;
                producto.descripcion = descripcion;
                producto.precio = precio;
                producto.categoria = categoria;
                producto.imagen = imagen;
                this.renderizarCatalogo();
                modal.style.display = 'none';
                form.reset();
                titulo.textContent = 'Agregar Nuevo Producto';
                // Restaurar el comportamiento original del form
                form.onsubmit = null;
            } else {
                alert('Completa todos los campos obligatorios.');
            }
        };
    }

    // Permite exportar el menú como JSON
    exportarMenu() {
        const dataStr = JSON.stringify(this.productos, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'menu_cafeteria.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    // Permite gestionar categorías
    obtenerCategorias() {
        const cats = [...new Set(this.productos.map(p => p.categoria))];
        return cats;
    }

    // Cargar categorías en el select del formulario
    cargarCategoriasEnSelect() {
        const select = document.getElementById('producto-categoria');
        if (!select) return;

        const categorias = this.obtenerCategorias();
        select.innerHTML = '<option value="">Seleccionar categoría</option>';

        categorias.forEach(categoria => {
            const option = document.createElement('option');
            option.value = categoria;
            option.textContent = categoria.charAt(0).toUpperCase() + categoria.slice(1);
            select.appendChild(option);
        });
    }

    // Gestionar categorías desde modal
    gestionarCategorias() {
        const modal = document.getElementById('modal-categorias');
        if (modal) {
            modal.style.display = 'flex';
            this.renderizarCategoriasModal();
        }
    }

    // Renderizar categorías en el modal
    renderizarCategoriasModal() {
        const lista = document.getElementById('lista-categorias-modal');
        if (!lista) return;

        lista.innerHTML = '';
        const categorias = this.obtenerCategorias();

        categorias.forEach(categoria => {
            const div = document.createElement('div');
            div.className = 'categoria-item';
            div.innerHTML = `
                <span>${categoria.charAt(0).toUpperCase() + categoria.slice(1)}</span>
                <button class="btn-eliminar-categoria" onclick="window.gestorProductos.eliminarCategoria('${categoria}')">🗑️</button>
            `;
            lista.appendChild(div);
        });
    }

    // Agregar categoría desde modal
    agregarCategoriaDesdeModal() {
        const input = document.getElementById('nueva-categoria');
        if (!input) return;

        const nombre = input.value.trim().toLowerCase();
        if (!nombre) {
            alert('El nombre de la categoría no puede estar vacío.');
            return;
        }

        const categorias = this.obtenerCategorias();
        if (!categorias.includes(nombre)) {
            alert('Categoría "' + nombre + '" agregada. Podrás usarla al crear nuevos productos.');
            input.value = '';
            this.renderizarCategoriasModal();
            this.cargarCategoriasEnSelect();
        } else {
            alert('La categoría "' + nombre + '" ya existe.');
        }
    }

    // Limpiar todos los filtros
    limpiarFiltros() {
        // Limpiar filtro de categoría
        document.querySelectorAll('.filtro-categoria').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('.filtro-categoria[data-categoria="todos"]').classList.add('active');
        this.filtroActual = 'todos';

        // Limpiar filtro de precio
        const filtroPrecio = document.getElementById('filtro-precio');
        if (filtroPrecio) {
            filtroPrecio.value = '';
        }

        // Limpiar filtro de disponibilidad
        const filtroDisponible = document.getElementById('filtro-disponible');
        if (filtroDisponible) {
            filtroDisponible.checked = false;
        }

        // Limpiar buscador
        const buscador = document.getElementById('buscador-productos');
        if (buscador) {
            buscador.value = '';
        }

        // Renderizar catálogo completo
        this.renderizarCatalogo();
    }

    agregarCategoriaManual(nombre) {
        nombre = nombre.trim().toLowerCase();
        if (!nombre) {
            alert('El nombre de la categoría no puede estar vacío.');
            return;
        }
        const categorias = this.obtenerCategorias();
        if (!categorias.includes(nombre)) {
            // La categoría se considera agregada cuando se crea el primer producto con esa categoría
            alert('Categoría "' + nombre + '" agregada. Podrás usarla al crear nuevos productos.');
            this.renderizarCategorias();
        } else {
            alert('La categoría "' + nombre + '" ya existe.');
        }
    }

    eliminarCategoria(categoria) {
        const productosEnCategoria = this.productos.filter(p => p.categoria === categoria);
        if (productosEnCategoria.length > 0) {
            alert('No se puede eliminar la categoría "' + categoria + '" porque tiene productos asociados.');
            return;
        }
        // Aquí podríamos eliminar la categoría del sistema si fuera necesario
        alert('Categoría "' + categoria + '" eliminada.');
        this.renderizarCategorias();
    }

    renderizarCategorias() {
        const lista = document.getElementById('lista-categorias');
        if (!lista) return;
        lista.innerHTML = '';
        const categorias = this.obtenerCategorias();
        categorias.forEach(categoria => {
            const div = document.createElement('div');
            div.className = 'categoria-item';
            div.innerHTML = `
                <span>${categoria.charAt(0).toUpperCase() + categoria.slice(1)}</span>
                <button class="btn-eliminar-categoria" onclick="window.gestorProductos.eliminarCategoria('${categoria}')">🗑️</button>
            `;
            lista.appendChild(div);
        });
    }

    // Buscar cliente simple (sin APIs)
    buscarCliente(termino) {
        // Buscar en localStorage de clientes
        const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria') || '{}');
        let cliente = Object.values(clientes).find(c =>
            c.id_cliente === termino ||
            c.nombres.toLowerCase().includes(termino.toLowerCase()) ||
            c.apellidos.toLowerCase().includes(termino.toLowerCase()) ||
            `${c.nombres} ${c.apellidos}`.toLowerCase().includes(termino.toLowerCase())
        );
        return cliente;
    }

    // Mostrar información del cliente seleccionado
    mostrarInfoCliente(cliente) {
        const infoDiv = document.getElementById('info-cliente-venta');
        const accionesDiv = document.getElementById('acciones-cliente-venta');

        if (!cliente) {
            infoDiv.innerHTML = '<p style="color:#dc3545;">Cliente no encontrado.</p>';
            accionesDiv.innerHTML = '';
            return;
        }

        infoDiv.innerHTML = `
            <div style="background:#fff;border:1px solid #dee2e6;border-radius:8px;padding:12px;">
                <h4 style="margin:0 0 8px 0;color:#8B4513;">👤 ${cliente.nombres} ${cliente.apellidos}</h4>
                <div style="font-size:0.9rem;">
                    <div><strong>ID:</strong> ${cliente.id_cliente}</div>
                    <div><strong>Email:</strong> ${cliente.correo_electronico}</div>
                    <div><strong>Rol:</strong> ${cliente.rol_institucion}</div>
                </div>
            </div>
        `;

        accionesDiv.innerHTML = `
            <div style="display:flex;gap:8px;">
                <button id="btn-editar-cliente" class="btn-primary" style="padding:6px 12px;font-size:0.9rem;">✏️ Editar Cliente</button>
                <button id="btn-limpiar-cliente" class="btn-cancel" style="padding:6px 12px;font-size:0.9rem;">❌ Limpiar</button>
            </div>
        `;

        // Eventos para los botones
        document.getElementById('btn-editar-cliente').addEventListener('click', () => {
            this.editarCliente(cliente.id_cliente);
        });

        document.getElementById('btn-limpiar-cliente').addEventListener('click', () => {
            this.limpiarClienteSeleccionado();
        });
    }

    // Editar cliente - abrir modal de edición
    editarCliente(clienteId) {
        const cliente = this.buscarCliente(clienteId);
        if (!cliente) {
            alert('Cliente no encontrado');
            return;
        }

        this.mostrarModalEditarCliente(cliente);
    }

    // Mostrar modal para editar cliente
    mostrarModalEditarCliente(cliente) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content" style="max-width:500px;">
                <div class="modal-header">
                    <h3>✏️ Editar Cliente</h3>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body">
                    <form id="form-editar-cliente">
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:15px;">
                            <div>
                                <label style="display:block;margin-bottom:5px;font-weight:bold;">Nombres:</label>
                                <input type="text" id="edit-nombres" value="${cliente.nombres}" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                            </div>
                            <div>
                                <label style="display:block;margin-bottom:5px;font-weight:bold;">Apellidos:</label>
                                <input type="text" id="edit-apellidos" value="${cliente.apellidos}" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                            </div>
                        </div>
                        <div style="margin-bottom:15px;">
                            <label style="display:block;margin-bottom:5px;font-weight:bold;">Email:</label>
                            <input type="email" id="edit-email" value="${cliente.correo_electronico}" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                        </div>
                        <div style="margin-bottom:15px;">
                            <label style="display:block;margin-bottom:5px;font-weight:bold;">Teléfono:</label>
                            <input type="tel" id="edit-telefono" value="${cliente.telefono_principal}" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                        </div>
                        <div style="margin-bottom:15px;">
                            <label style="display:block;margin-bottom:5px;font-weight:bold;">Rol Institución:</label>
                            <select id="edit-rol" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                                <option value="estudiante" ${cliente.rol_institucion === 'estudiante' ? 'selected' : ''}>Estudiante</option>
                                <option value="profesor" ${cliente.rol_institucion === 'profesor' ? 'selected' : ''}>Profesor</option>
                                <option value="administrativo" ${cliente.rol_institucion === 'administrativo' ? 'selected' : ''}>Administrativo</option>
                            </select>
                        </div>
                    </form>
                </div>
                <div class="modal-footer" style="display:flex;gap:10px;justify-content:flex-end;padding:15px;border-top:1px solid #eee;">
                    <button class="btn-cancel" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
                    <button class="btn-primary" id="btn-guardar-edicion">💾 Guardar Cambios</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Evento para guardar cambios
        document.getElementById('btn-guardar-edicion').addEventListener('click', () => {
            this.guardarEdicionCliente(cliente.id_cliente);
        });
    }

    // Guardar edición del cliente
    guardarEdicionCliente(clienteId) {
        const nombres = document.getElementById('edit-nombres').value.trim();
        const apellidos = document.getElementById('edit-apellidos').value.trim();
        const email = document.getElementById('edit-email').value.trim();
        const telefono = document.getElementById('edit-telefono').value.trim();
        const rol = document.getElementById('edit-rol').value;

        // Validaciones básicas
        if (!nombres || !apellidos || !email || !telefono || !rol) {
            alert('Todos los campos son obligatorios');
            return;
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Formato de email inválido');
            return;
        }

        // Validar teléfono (solo números, 10 dígitos)
        const telefonoRegex = /^[0-9]{10}$/;
        if (!telefonoRegex.test(telefono)) {
            alert('El teléfono debe tener 10 dígitos numéricos');
            return;
        }

        // Cargar clientes del localStorage
        const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria') || '{}');

        if (!clientes[clienteId]) {
            alert('Cliente no encontrado');
            return;
        }

        // Verificar si el email ya existe en otro cliente
        const emailExiste = Object.values(clientes).some(c =>
            c.id_cliente !== clienteId && c.correo_electronico.toLowerCase() === email.toLowerCase()
        );

        if (emailExiste) {
            alert('Este email ya está registrado por otro cliente');
            return;
        }

        // Actualizar datos del cliente
        clientes[clienteId] = {
            ...clientes[clienteId],
            nombres: nombres,
            apellidos: apellidos,
            correo_electronico: email,
            telefono_principal: telefono,
            rol_institucion: rol
        };

        // Guardar en localStorage
        localStorage.setItem('clientes_cafeteria', JSON.stringify(clientes));

        // Cerrar modal
        document.querySelector('.modal-overlay').remove();

        // Actualizar información mostrada si es el cliente seleccionado
        if (this.clienteSeleccionado === clienteId) {
            const clienteActualizado = clientes[clienteId];
            this.mostrarInfoCliente(clienteActualizado);
        }

        // Mostrar mensaje de éxito
        this.mostrarMensajeExito('Cliente actualizado correctamente');
    }

    // Limpiar cliente seleccionado
    limpiarClienteSeleccionado() {
        this.clienteSeleccionado = null;
        document.getElementById('buscar-cliente-venta').value = '';
        document.getElementById('info-cliente-venta').innerHTML = '';
        document.getElementById('acciones-cliente-venta').innerHTML = '';
    }

    // Mostrar mensaje de éxito
    mostrarMensajeExito(mensaje) {
        // Crear elemento de mensaje temporal
        const mensajeDiv = document.createElement('div');
        mensajeDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 10000;
            font-weight: bold;
        `;
        mensajeDiv.textContent = mensaje;

        document.body.appendChild(mensajeDiv);

        // Remover después de 3 segundos
        setTimeout(() => {
            if (mensajeDiv.parentNode) {
                mensajeDiv.parentNode.removeChild(mensajeDiv);
            }
        }, 3000);
    }

    // Procesa la venta y redirige a facturación
    procesarVenta() {
        if (this.carrito.length === 0) {
            alert('No hay productos en el carrito.');
            return;
        }

        // Verificar que se haya seleccionado un cliente
        if (!this.clienteSeleccionado) {
            alert('Debe seleccionar un cliente antes de procesar la venta.');
            return;
        }

        // Obtener método de pago seleccionado
        const metodoPago = document.getElementById('metodo-pago').value || 'Efectivo';

        // Calcular total de la venta
        const totalVenta = this.carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);

        // Obtener cliente completo para guardar en la venta
        const cliente = this.buscarCliente(this.clienteSeleccionado);

        // Actualizar información del cliente con la compra
        this.actualizarHistorialCliente(this.clienteSeleccionado, totalVenta);

            // Guardar productos, método de pago y cliente en localStorage para la factura
            localStorage.setItem('venta_actual', JSON.stringify({
                productos: this.carrito,
                metodoPago,
                cliente: cliente
            }));

            // Guardar la venta en el historial de ventas (para reportes)
            const ventas = JSON.parse(localStorage.getItem('ventas') || '[]');
            ventas.push({
                fecha: new Date().toISOString(),
                fechaFormateada: new Date().toISOString().split('T')[0],
                cliente: cliente,
                items: this.carrito.map(item => ({
                    id: item.id,
                    nombre: item.nombre,
                    cantidad: item.cantidad,
                    precio: item.precio
                })),
                total: totalVenta,
                metodoPago: metodoPago,
                vendedor: 'Cafetería Cesde' // Puedes cambiar esto si tienes sistema de usuarios
            });
            localStorage.setItem('ventas', JSON.stringify(ventas));

            this.carrito = [];
            this.actualizarCarritoUI();
            document.getElementById('modal-carrito').style.display = 'none';
            window.location.href = 'factura.html';
    }

    // Actualizar historial de compras del cliente
    actualizarHistorialCliente(clienteId, totalCompra) {
        const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria') || '{}');

        if (clientes[clienteId]) {
            // Inicializar campos de historial si no existen
            if (!clientes[clienteId].total_compras) {
                clientes[clienteId].total_compras = 0;
            }
            if (!clientes[clienteId].numero_compras) {
                clientes[clienteId].numero_compras = 0;
            }
            if (!clientes[clienteId].ultima_compra) {
                clientes[clienteId].ultima_compra = null;
            }
            if (!clientes[clienteId].historial_compras) {
                clientes[clienteId].historial_compras = [];
            }

            // Actualizar estadísticas del cliente
            clientes[clienteId].total_compras += totalCompra;
            clientes[clienteId].numero_compras += 1;
            clientes[clienteId].ultima_compra = new Date().toISOString();

            // Agregar compra al historial
            clientes[clienteId].historial_compras.push({
                fecha: new Date().toISOString(),
                total: totalCompra,
                productos: this.carrito.length
            });

            // Guardar cambios
            localStorage.setItem('clientes_cafeteria', JSON.stringify(clientes));
        }
    }
}

// Inicializar gestor de productos cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    // Filtro solo disponibles
    const filtroDisponible = document.getElementById('filtro-disponible');
    if (filtroDisponible) {
        filtroDisponible.addEventListener('change', function() {
            let productosFiltrados = window.gestorProductos.productos;
            if (filtroDisponible.checked) {
                productosFiltrados = productosFiltrados.filter(p => p.stock > 0);
            }
            const contenedor = document.getElementById('catalogo-productos');
            if (contenedor) {
                contenedor.innerHTML = '';
                productosFiltrados.forEach(producto => {
            const div = document.createElement('div');
            div.className = 'producto-card';
            const imagenSrc = producto.imagen || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg==';
            div.innerHTML = `
                <div class=\"producto-imagen\" style=\"height:120px;border-radius:8px 8px 0 0;overflow:hidden;\">
                    <img src=\"${imagenSrc}\" alt=\"${producto.nombre}\" style=\"width:100%;height:100%;object-fit:cover;\" onerror=\"this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg=='\">
                </div>
                        <div class=\"producto-info\" style=\"padding:1rem;\">
                            <h3 style=\"margin:0 0 0.5rem 0;font-size:1.2rem;\">${producto.nombre}</h3>
                            <p style=\"margin:0 0 0.5rem 0;color:#555;\">${producto.descripcion}</p>
                            <p style=\"margin:0 0 0.5rem 0;font-weight:bold;\">Precio: $${producto.precio}</p>
                            <p style=\"margin:0 0 1rem 0;color:#888;\">Stock: ${producto.stock}</p>
                            <input type=\"number\" min=\"1\" max=\"${producto.stock}\" value=\"1\" id=\"cantidad-${producto.id}\" style=\"width:60px;margin-right:8px;\" ${producto.stock === 0 ? 'disabled' : ''} />
                            <button style=\"background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;\" onclick=\"window.gestorProductos.agregarAlCarrito(${producto.id})\" ${producto.stock === 0 ? 'disabled' : ''}>Agregar al Carrito</button>
                        </div>
                    `;
                    contenedor.appendChild(div);
                });
            }
        });
    }
    // Botones de ordenamiento
    const btnOrdenNombre = document.querySelector('.btn-ordenar[data-orden="nombre"]');
    const btnOrdenPrecio = document.querySelector('.btn-ordenar[data-orden="precio"]');
    const btnOrdenCategoria = document.querySelector('.btn-ordenar[data-orden="categoria"]');
    function renderizarOrdenado(orden) {
        let productos = window.gestorProductos.productos.slice();
        if (orden === 'nombre') {
            productos.sort((a, b) => a.nombre.localeCompare(b.nombre));
        } else if (orden === 'precio') {
            productos.sort((a, b) => a.precio - b.precio);
        } else if (orden === 'categoria') {
            productos.sort((a, b) => a.categoria.localeCompare(b.categoria));
        }
        const contenedor = document.getElementById('catalogo-productos');
        if (contenedor) {
            contenedor.innerHTML = '';
        productos.forEach(producto => {
            const div = document.createElement('div');
            div.className = 'producto-card';
            const imagenSrc = producto.imagen || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg==';
            div.innerHTML = `
                <div class=\"producto-imagen\" style=\"height:120px;border-radius:8px 8px 0 0;overflow:hidden;\">
                    <img src=\"${imagenSrc}\" alt=\"${producto.nombre}\" style=\"width:100%;height:100%;object-fit:cover;\" onerror=\"this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg=='\">
                </div>
                    <div class=\"producto-info\" style=\"padding:1rem;\">
                        <h3 style=\"margin:0 0 0.5rem 0;font-size:1.2rem;\">${producto.nombre}</h3>
                        <p style=\"margin:0 0 0.5rem 0;color:#555;\">${producto.descripcion}</p>
                        <p style=\"margin:0 0 0.5rem 0;font-weight:bold;\">Precio: $${producto.precio}</p>
                        <p style=\"margin:0 0 1rem 0;color:#888;\">Stock: ${producto.stock}</p>
                        <input type=\"number\" min=\"1\" max=\"${producto.stock}\" value=\"1\" id=\"cantidad-${producto.id}\" style=\"width:60px;margin-right:8px;\" ${producto.stock === 0 ? 'disabled' : ''} />
                        <button style=\"background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;\" onclick=\"window.gestorProductos.agregarAlCarrito(${producto.id})\" ${producto.stock === 0 ? 'disabled' : ''}>Agregar al Carrito</button>
                    </div>
                `;
                contenedor.appendChild(div);
            });
        }
    }
    if (btnOrdenNombre) {
        btnOrdenNombre.addEventListener('click', function() {
            renderizarOrdenado('nombre');
        });
    }
    if (btnOrdenPrecio) {
        btnOrdenPrecio.addEventListener('click', function() {
            renderizarOrdenado('precio');
        });
    }
    if (btnOrdenCategoria) {
        btnOrdenCategoria.addEventListener('click', function() {
            renderizarOrdenado('categoria');
        });
    }
    // Filtro de rango de precios
    const filtroPrecio = document.getElementById('filtro-precio');
    if (filtroPrecio) {
        filtroPrecio.addEventListener('change', function() {
            let rango = filtroPrecio.value;
            let productosFiltrados = window.gestorProductos.productos;
            if (rango === 'bajo') {
                productosFiltrados = productosFiltrados.filter(p => p.precio <= 3000);
            } else if (rango === 'medio') {
                productosFiltrados = productosFiltrados.filter(p => p.precio > 3000 && p.precio <= 6000);
            } else if (rango === 'alto') {
                productosFiltrados = productosFiltrados.filter(p => p.precio > 6000);
            }
            // Renderizar solo los productos filtrados
            const contenedor = document.getElementById('catalogo-productos');
            if (contenedor) {
                contenedor.innerHTML = '';
                productosFiltrados.forEach(producto => {
                    const div = document.createElement('div');
                    div.className = 'producto-card';
                    const imagenSrc = producto.imagen || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg==';
                    div.innerHTML = `
                        <div class=\"producto-imagen\" style=\"height:120px;border-radius:8px 8px 0 0;overflow:hidden;\">
                            <img src=\"${imagenSrc}\" alt=\"${producto.nombre}\" style=\"width:100%;height:100%;object-fit:cover;\" onerror=\"this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg=='\">
                        </div>
                        <div class=\"producto-info\" style=\"padding:1rem;\">
                            <h3 style=\"margin:0 0 0.5rem 0;font-size:1.2rem;\">${producto.nombre}</h3>
                            <p style=\"margin:0 0 0.5rem 0;color:#555;\">${producto.descripcion}</p>
                            <p style=\"margin:0 0 0.5rem 0;font-weight:bold;\">Precio: $${producto.precio}</p>
                            <p style=\"margin:0 0 1rem 0;color:#888;\">Stock: ${producto.stock}</p>
                            <input type=\"number\" min=\"1\" max=\"${producto.stock}\" value=\"1\" id=\"cantidad-${producto.id}\" style=\"width:60px;margin-right:8px;\" ${producto.stock === 0 ? 'disabled' : ''} />
                            <button style=\"background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;\" onclick=\"window.gestorProductos.agregarAlCarrito(${producto.id})\" ${producto.stock === 0 ? 'disabled' : ''}>Agregar al Carrito</button>
                        </div>
                    `;
                    contenedor.appendChild(div);
                });
            }
        });
    }
    // Cliente en venta (ya inicializado en constructor)

    // Buscar cliente antes de procesar venta
    const inputBuscarCliente = document.getElementById('buscar-cliente-venta');
    const btnBuscarCliente = document.getElementById('btn-buscar-cliente-venta');
    const infoClienteVenta = document.getElementById('info-cliente-venta');
    if (inputBuscarCliente && btnBuscarCliente && infoClienteVenta) {
        btnBuscarCliente.addEventListener('click', function() {
            const termino = inputBuscarCliente.value.trim();
            if (!termino) {
                infoClienteVenta.textContent = 'Ingrese nombre o ID.';
                window.gestorProductos.clienteSeleccionado = null;
                return;
            }
            // Buscar en localStorage
            const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria') || '{}');
            let cliente = Object.values(clientes).find(c =>
                c.id_cliente === termino ||
                c.nombres.toLowerCase().includes(termino.toLowerCase()) ||
                c.apellidos.toLowerCase().includes(termino.toLowerCase()) ||
                `${c.nombres} ${c.apellidos}`.toLowerCase().includes(termino.toLowerCase())
            );
            if (cliente) {
                window.gestorProductos.clienteSeleccionado = cliente.id_cliente;
                window.gestorProductos.mostrarInfoCliente(cliente);
            } else {
                window.gestorProductos.mostrarInfoCliente(null);
                window.gestorProductos.clienteSeleccionado = null;
            }
        });
    }
    window.gestorProductos = new GestorProductos();
    // Abrir modal carrito al hacer clic en el ícono
    const carritoMenu = document.getElementById('carrito-menu');
    if (carritoMenu) {
        carritoMenu.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('modal-carrito').style.display = 'flex';
            window.gestorProductos.renderizarCarrito();
        });
    }
    // Cerrar modal carrito
    const btnCerrarCarrito = document.getElementById('btn-cerrar-carrito');
    if (btnCerrarCarrito) {
        btnCerrarCarrito.addEventListener('click', function() {
            document.getElementById('modal-carrito').style.display = 'none';
        });
    }
    // Procesar venta
    const btnProcesarVenta = document.getElementById('btn-procesar-venta');
    if (btnProcesarVenta) {
        btnProcesarVenta.addEventListener('click', function() {
            window.gestorProductos.procesarVenta();
        });
    }

    // Botón agregar producto (abre modal)
    const btnAgregarProducto = document.getElementById('btn-agregar-producto');
    const modalProducto = document.getElementById('modal-producto');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal');
    if (btnAgregarProducto && modalProducto) {
        btnAgregarProducto.addEventListener('click', function() {
            modalProducto.style.display = 'flex';
        });
    }
    if (btnCerrarModal && modalProducto) {
        btnCerrarModal.addEventListener('click', function() {
            modalProducto.style.display = 'none';
        });
    }

    // Guardar producto desde el formulario
    const formProducto = document.getElementById('form-producto');
    if (formProducto) {
        formProducto.addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre = document.getElementById('producto-nombre').value;
            const descripcion = document.getElementById('producto-descripcion') ? document.getElementById('producto-descripcion').value : '';
            const precio = parseInt(document.getElementById('producto-precio').value);
            const categoria = document.getElementById('producto-categoria').value;
            const imagen = document.getElementById('producto-imagen') ? document.getElementById('producto-imagen').value : '';
            const stock = 10; // Stock por defecto para nuevos productos
            if (nombre && precio && categoria) {
                window.gestorProductos.agregarProductoManual(nombre, descripcion, precio, categoria, stock, imagen);
                modalProducto.style.display = 'none';
                formProducto.reset();
            } else {
                alert('Completa todos los campos obligatorios.');
            }
        });
    }

    // Botón exportar menú
    const btnExportarMenu = document.getElementById('btn-exportar-menu');
    if (btnExportarMenu) {
        btnExportarMenu.addEventListener('click', function() {
            window.gestorProductos.exportarMenu();
        });
    }

    // Botón gestionar categorías (modal)
    const btnGestionarCategorias = document.getElementById('btn-gestionar-categorias');
    const modalCategorias = document.getElementById('modal-categorias');
    const btnCerrarCategorias = document.getElementById('btn-cerrar-categorias');
    if (btnGestionarCategorias && modalCategorias) {
        btnGestionarCategorias.addEventListener('click', function() {
            window.gestorProductos.gestionarCategorias();
        });
    }
    if (btnCerrarCategorias && modalCategorias) {
        btnCerrarCategorias.addEventListener('click', function() {
            modalCategorias.style.display = 'none';
        });
    }

    // Agregar categoría desde el modal
    const btnAgregarCategoria = document.getElementById('btn-agregar-categoria');
    if (btnAgregarCategoria) {
        btnAgregarCategoria.addEventListener('click', function() {
            window.gestorProductos.agregarCategoriaDesdeModal();
        });
    }

    // Formulario para agregar producto
    const formAgregarProducto = document.getElementById('form-agregar-producto');
    if (formAgregarProducto) {
        formAgregarProducto.addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre = document.getElementById('producto-nombre').value;
            const precio = parseInt(document.getElementById('producto-precio').value);
            const categoria = document.getElementById('producto-categoria').value;
            const stock = parseInt(document.getElementById('producto-stock').value) || 0;
            const descripcion = document.getElementById('producto-descripcion').value;

            if (nombre && precio && categoria) {
                window.gestorProductos.agregarProductoManual(nombre, descripcion, precio, categoria, stock);
                formAgregarProducto.reset();
                alert('Producto agregado correctamente');
            } else {
                alert('Completa todos los campos obligatorios.');
            }
        });
    }

    // Buscador de productos
    const buscador = document.getElementById('buscador-productos');
    if (buscador) {
        buscador.addEventListener('input', function(e) {
            const query = e.target.value;
            let resultados = window.gestorProductos.buscarProductos(query);
            // Renderizar solo los resultados
            const contenedor = document.getElementById('catalogo-productos');
            if (contenedor) {
                contenedor.innerHTML = '';
                resultados.forEach(producto => {
                    const div = document.createElement('div');
                    div.className = 'producto-card';
                    const imagenSrc = producto.imagen || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg==';
                    div.innerHTML = `
                        <div class="producto-imagen" style="height:120px;border-radius:8px 8px 0 0;overflow:hidden;">
                            <img src="${imagenSrc}" alt="${producto.nombre}" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5TaW4gSW1hZ2VuPC90ZXh0Pjwvc3ZnPg=='">
                        </div>
                        <div class="producto-info" style="padding:1rem;">
                            <h3 style="margin:0 0 0.5rem 0;font-size:1.2rem;">${producto.nombre}</h3>
                            <p style="margin:0 0 0.5rem 0;color:#555;">${producto.descripcion}</p>
                            <p style="margin:0 0 0.5rem 0;font-weight:bold;">Precio: $${producto.precio}</p>
                            <p style="margin:0 0 1rem 0;color:#888;">Stock: ${producto.stock}</p>
                            <input type="number" min="1" max="${producto.stock}" value="1" id="cantidad-${producto.id}" style="width:60px;margin-right:8px;" ${producto.stock === 0 ? 'disabled' : ''} />
                            <button style="background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;" onclick="window.gestorProductos.agregarAlCarrito(${producto.id})" ${producto.stock === 0 ? 'disabled' : ''}>Agregar al Carrito</button>
                        </div>
                    `;
                    contenedor.appendChild(div);
                });
            }
        });
    }
});
