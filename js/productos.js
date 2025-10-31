// Clase base Producto
// Representa un producto de la cafetería
import Producto from "./producto.js";
import Categoria from "./categoria.js";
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
                    <p style="margin:0 0 1rem 0;color:#888;">Categoría: ${producto.categoria.charAt(0).toUpperCase()+producto.categoria.slice(1)}</p>
                    <input type="number" min="1" value="1" id="cantidad-${producto.productoID}" style="width:60px;margin-right:8px;" 'disabled' : ''} />
                    <button style="background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;" onclick="window.gestorProductos.agregarAlCarrito(${producto.productoID})" >Agregar al Carrito</button>
                    <button style="background:#007bff;color:#fff;border:none;padding:0.5rem;border-radius:4px;cursor:pointer;margin-left:8px;" onclick="window.gestorProductos.editarProducto(${producto.productoID})" title="Editar producto">✏️</button>
                </div>
            `;
            contenedor.appendChild(div);
        });
    }
    constructor() {
        // Lista de productos con categorías ampliadas e imágenes reales
        this.productos = this.cargarProductos();
        this.filtroActual = 'todos';
        this.clienteSeleccionado = null; // Inicializar propiedad
        this.configurarEventos();
        this.renderizarCatalogo();
        this.cargarCategoriasEnSelect(); // Cargar categorías al inicializar
    }

    cargarProductos() {
        const data = localStorage.getItem('productos_cafeteria.json');
        return data ? JSON.parse(data) : [];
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
        const producto = this.productos.find(p => p.productoID === id);
        if (producto) {

            const cantidadInput = document.getElementById(`cantidad-${id}`);
            let cantidad = cantidadInput ? parseInt(cantidadInput.value) : 1;
            if (isNaN(cantidad) || cantidad < 1) cantidad = 1;
            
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

        const cliente = this.buscarCliente(this.clienteSeleccionado);
        
        const metodoPago = document.getElementById('metodo-pago')
        const campoEfectivo = document.getElementById('efectivo-pago')

        metodoPago.addEventListener('change',function(){
            const contenedorEfectivo = campoEfectivo ? campoEfectivo.closest('div') : null;
            if(contenedorEfectivo){
                if(metodoPago.value==='Efectivo'){
                    contenedorEfectivo.style.display = 'block';
                } else {
                    contenedorEfectivo.style.display = 'none';
                }
            }
        })

        let descuentoTexto = 'Descuento: 0%';
        let totalConDescuento = total;

        if (cliente && cliente.descuentoAplicable) {
            descuentoTexto = 'Descuento: ' + (cliente.descuentoAplicable * 100) + '%';
            totalConDescuento = total - (total * cliente.descuentoAplicable);
            totalConDescuento = Math.round(totalConDescuento / 50) * 50;
        }

        this.totalConDescuento = totalConDescuento
        this.totalSinDescuento = total

        document.getElementById('carrito-descuento').textContent = descuentoTexto;
        document.getElementById('carrito-total').textContent = 'Total: $' + totalConDescuento;
    }

    actualizarCarritoSiEstaAbierto() {
        const modalCarrito = document.getElementById('modal-carrito');

        if (modalCarrito && modalCarrito.style.display === 'flex') {
            this.renderizarCarrito();
        }
    }

    // Elimina un producto del carrito
    eliminarDelCarrito(idx) {
       
        const prod = this.carrito[idx];
       
        this.carrito.splice(idx, 1);
        this.actualizarCarritoUI();
        this.renderizarCatalogo();
    }
    // Permite agregar productos desde un formulario simple
    agregarProductoManual(nombre, descripcion, precio, categoria,imagen = '') {
        
        this.productos.push(new Producto(null, nombre, descripcion, precio, categoria,imagen));
        localStorage.setItem('productos_cafeteria.json', JSON.stringify(this.productos));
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
    const producto = this.productos.find(p => p.productoID === id);
    if (!producto) return;

    // Abrir modal y llenar con datos del producto
    const modal = document.getElementById('modal-producto');
    const titulo = document.getElementById('modal-titulo');
    const form = document.getElementById('form-producto');
    
    form.dataset.editandoId = id;

    titulo.textContent = 'Editar Producto';
    document.getElementById('producto-nombre').value = producto.nombre;
    document.getElementById('producto-descripcion').value = producto.descripcion || '';
    document.getElementById('producto-precio').value = producto.precio;
    document.getElementById('producto-categoria').value = producto.categoria;
    document.getElementById('producto-imagen').value = producto.imagen || '';
    
    modal.style.display = 'flex';

    // Modificar el submit para actualizar
    form.onsubmit = (e) => {
            e.preventDefault();
            const nombre = document.getElementById('producto-nombre').value.trim();
            const descripcion = document.getElementById('producto-descripcion').value.trim();
            const precio = parseInt(document.getElementById('producto-precio').value);
            const categoria = document.getElementById('producto-categoria').value;
            const imagen = document.getElementById('producto-imagen').value.trim();

            if (nombre && precio && categoria) {
                // Actualizar producto
                producto.nombre = nombre;
                producto.descripcion = descripcion;
                producto.precio = precio;
                producto.categoria = categoria;
                producto.imagen = imagen;
                
                // 👈 GUARDAR EN LOCALSTORAGE
                localStorage.setItem('productos_cafeteria.json', JSON.stringify(this.productos));
                
                // Renderizar catálogo actualizado
                this.renderizarCatalogo();
                
                // Cerrar modal y limpiar
                modal.style.display = 'none';
                form.reset();
                titulo.textContent = 'Agregar Nuevo Producto';
                
                // Restaurar el comportamiento original del form
                delete form.dataset.editandoId;
                form.onsubmit = null;
                
                alert('Producto actualizado correctamente');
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
        // const cats = [...new Set(this.productos.map(p => p.categoria))];
        // return cats;
        const data = localStorage.getItem('productos_categorias_cafeteria.json');
        const categorias = data ? JSON.parse(data) : [];
        return [...new Set(categorias.map(item => item.categoria))];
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
        const data = localStorage.getItem('productos_categorias_cafeteria.json');
        const categoriasObj = data ? JSON.parse(data) : [];

        if (!categorias.includes(nombre)) {

            categoriasObj.push(new Categoria(nombre));
            localStorage.setItem('productos_categorias_cafeteria.json', JSON.stringify(categoriasObj));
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
        const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria.json') || '{}');
        const terminoStr = String(termino).toLowerCase();
        
        return Object.values(clientes).find(c => {
            // Buscar por ID (exacto)
            if (String(c.clienteID) === String(termino)) return true;
            
            // Buscar por nombres/apellidos (parcial, case-insensitive)
            const nombres = (c.nombres || '').toLowerCase();
            const apellidos = (c.apellidos || '').toLowerCase();
            const nombreCompleto = `${nombres} ${apellidos}`;
            
            return nombres.includes(terminoStr) || 
                apellidos.includes(terminoStr) || 
                nombreCompleto.includes(terminoStr);
        });
    }

    // Mostrar información del cliente seleccionado
    mostrarInfoCliente(cliente) {
        const infoDiv = document.getElementById('info-cliente-venta');
        const accionesDiv = document.getElementById('acciones-cliente-venta');

        if (!cliente) {
            infoDiv.innerHTML = '<p style="color:#dc3545;">Cliente no encontrado.</p>';
            accionesDiv.innerHTML = '';
            this.clienteSeleccionado = null
            this.actualizarCarritoSiEstaAbierto()
            return;
        }

        infoDiv.innerHTML = `
            <div style="background:#fff;border:1px solid #dee2e6;border-radius:8px;padding:12px;">
                <h4 style="margin:0 0 8px 0;color:#8B4513;">👤 ${cliente.nombres} ${cliente.apellidos}</h4>
                <div style="font-size:0.9rem;">
                    <div><strong>ID:</strong> ${cliente.numDocumento}</div>
                    <div><strong>Email:</strong> ${cliente.correoElectronico}</div>
                    <div><strong>Rol:</strong> ${cliente.rolInstitucion}</div>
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
            this.editarCliente(cliente.clienteID);
        });

        document.getElementById('btn-limpiar-cliente').addEventListener('click', () => {
            this.limpiarClienteSeleccionado();
        });
        this.actualizarCarritoSiEstaAbierto()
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
        console.log('Editando');
        console.log(cliente);
        const modal = document.createElement('div');        
        modal.className = 'modal-overlay';
        modal.style.display = 'flex'; 
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
        modal.style.zIndex = '10000';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';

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
                            <input type="email" id="edit-email" value="${cliente.correoElectronico}" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                        </div>
                        <div style="margin-bottom:15px;">
                            <label style="display:block;margin-bottom:5px;font-weight:bold;">Teléfono:</label>
                            <input type="tel" id="edit-telefono" value="${cliente.telefono}" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                        </div>
                        <div style="margin-bottom:15px;">
                            <label style="display:block;margin-bottom:5px;font-weight:bold;">Rol Institución:</label>
                            <select id="edit-rol" required style="width:100%;padding:8px;border:1px solid #ccc;border-radius:4px;">
                                <option value="estudiante" ${cliente.rolInstitucion === 'estudiante' ? 'selected' : ''}>Estudiante</option>
                                <option value="profesor" ${cliente.rolInstitucion === 'profesor' ? 'selected' : ''}>Profesor</option>
                                <option value="administrativo" ${cliente.rolInstitucion === 'administrativo' ? 'selected' : ''}>Administrativo</option>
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
            this.guardarEdicionCliente(cliente.clienteID);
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
        const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria.json') || '{}');
        let cliente = Object.values(clientes).find(c => c.clienteID === clienteId);
        if (!cliente) {
            alert('Cliente no encontrado');
            return;
        }

        // Verificar si el email ya existe en otro cliente
        const emailExiste = Object.values(clientes).some(c =>
            c.clienteID !== clienteId && c.correoElectronico.toLowerCase() === email.toLowerCase()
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
            correoElectronico: email,
            telefono: telefono,
            rolInstitucion: rol
        };

        // Guardar en localStorage
        localStorage.setItem('clientes_cafeteria.json', JSON.stringify(clientes));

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
        this.actualizarCarritoSiEstaAbierto()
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

        const totalPago = window.gestorProductos.totalConDescuento;
        const totalSinDescuento = window.gestorProductos.totalSinDescuento;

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
        let efectivoPago = 0.0

        if (metodoPago === 'Efectivo') {

            efectivoPago = parseFloat(document.getElementById('efectivo-pago').value);
            
            if (isNaN(efectivoPago) || efectivoPago < totalPago) {
                alert('El pago en efectivo debe ser mayor o igual al total de la compra.');
                return;  // Evitar continuar si no es suficiente el pago
            }
        }


        // Calcular total de la venta
        const totalVenta = totalPago
        const totalVentaSinDescuento = totalSinDescuento
        // Obtener cliente completo para guardar en la venta
        const cliente = this.buscarCliente(this.clienteSeleccionado);

        // Actualizar información del cliente con la compra
        this.actualizarHistorialCliente(this.clienteSeleccionado, totalVenta);

            // Guardar productos, método de pago y cliente en localStorage para la factura
            
            
            localStorage.setItem('venta_actual.json', JSON.stringify({
                productos: this.carrito,
                metodoPago,
                efectivoPago,
                cliente: cliente
            }));

            // Guardar la venta en el historial de ventas (para reportes)
            const ventas = JSON.parse(localStorage.getItem('ventas.json') || '[]');
            ventas.push({
                fecha: new Date().toLocaleString('sv-SE', { timeZone: 'America/Bogota' }),
                fechaFormateada: new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Bogota' }),
                cliente: cliente,
                items: this.carrito.map(item => ({
                    id: item.id,
                    nombre: item.nombre,
                    cantidad: item.cantidad,
                    precio: item.precio
                })),
                total: totalVenta,
                totalSinDescuento: totalVentaSinDescuento,
                metodoPago: metodoPago,
                vendedor: 'Cafetería Cesde' // Puedes cambiar esto si tienes sistema de usuarios
            });
            localStorage.setItem('ventas.json', JSON.stringify(ventas));

            this.carrito = [];
            this.actualizarCarritoUI();
            document.getElementById('modal-carrito').style.display = 'none';
            window.location.href = 'factura.html';
    }

    // Actualizar historial de compras del cliente
    actualizarHistorialCliente(clienteId, totalCompra) {
        const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria.json') || '{}');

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
            localStorage.setItem('clientes_cafeteria.json', JSON.stringify(clientes));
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
                            <input type=\"number\" min=\"1\" value=\"1\" id=\"cantidad-${producto.id}\" style=\"width:60px;margin-right:8px;\" />
                            <button style=\"background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;\" onclick=\"window.gestorProductos.agregarAlCarrito(${producto.id})\" >Agregar al Carrito</button>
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
                        <input type=\"number\" min=\"1\" value=\"1\" id=\"cantidad-${producto.id}\" style=\"width:60px;margin-right:8px;\" />
                        <button style=\"background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;\" onclick=\"window.gestorProductos.agregarAlCarrito(${producto.id})\" >Agregar al Carrito</button>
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
                            <input type=\"number\" min=\"1\" value=\"1\" id=\"cantidad-${producto.id}\" style=\"width:60px;margin-right:8px;\" />
                            <button style=\"background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;\" onclick=\"window.gestorProductos.agregarAlCarrito(${producto.id})\" >Agregar al Carrito</button>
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
            const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria.json') || '{}');
            let cliente = Object.values(clientes).find(c =>
                c.clienteID === termino ||
                c.nombres.toLowerCase().includes(termino.toLowerCase()) ||
                c.apellidos.toLowerCase().includes(termino.toLowerCase()) ||
                `${c.nombres} ${c.apellidos}`.toLowerCase().includes(termino.toLowerCase())
            );
            if (cliente) {
                window.gestorProductos.clienteSeleccionado = cliente.clienteID;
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
    const btnCancelarModal = document.getElementById('btn-cancelar');

    if (btnAgregarProducto && modalProducto) {
        btnAgregarProducto.addEventListener('click', function() {
            modalProducto.style.display = 'flex';
        });
    }
    // Función para cerrar modal
    const cerrarModal = () => {
        if (modalProducto) {
            modalProducto.style.display = 'none';
            delete formProducto.dataset.editandoId;
            formProducto.onsubmit = null;
            document.getElementById('modal-titulo').textContent = 'Agregar Nuevo Producto';
            formProducto.reset();   
        }
    };

    // Agregar event listeners a ambos botones
    if (btnCerrarModal) {
        btnCerrarModal.addEventListener('click', cerrarModal);
    }

    if (btnCancelarModal) {
        btnCancelarModal.addEventListener('click', cerrarModal);
    }

    // Guardar producto desde el formulario
    const formProducto = document.getElementById('form-producto');
    if (formProducto) {
        formProducto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (formProducto.dataset.editandoId) {
            return; // Detener ejecución, el onsubmit temporal lo manejará
            }

            const nombre = document.getElementById('producto-nombre').value;
            const descripcion = document.getElementById('producto-descripcion') ? document.getElementById('producto-descripcion').value : '';
            const precio = parseInt(document.getElementById('producto-precio').value);
            const categoria = document.getElementById('producto-categoria').value;
            const imagen = document.getElementById('producto-imagen').value ? document.getElementById('producto-imagen').value : '';
            
            
            if (nombre && precio && categoria) {
                window.gestorProductos.agregarProductoManual(nombre, descripcion, precio, categoria,imagen);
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
            const imagen = document.getElementById('producto-imagen').value ? document.getElementById('producto-imagen').value : ''
            const descripcion = document.getElementById('producto-descripcion').value;

            if (nombre && precio && categoria) {
                window.gestorProductos.agregarProductoManual(nombre, descripcion, precio, categoria, imagen);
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
                            <input type="number" min="1" value="1" id="cantidad-${producto.id}" style="width:60px;margin-right:8px;"  />
                            <button style="background:#8B4513;color:#fff;border:none;padding:0.5rem 1rem;border-radius:4px;cursor:pointer;" onclick="window.gestorProductos.agregarAlCarrito(${producto.id})" >Agregar al Carrito</button>
                        </div>
                    `;
                    contenedor.appendChild(div);
                });
            }
        });
    }
});
