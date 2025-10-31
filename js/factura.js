/**
 * Sistema de Facturación - Cafetería Cesde
 * Genera facturas, comprobantes y maneja impresión de documentos
 */

class SistemaFacturacion {
    constructor() {
        this.facturas = JSON.parse(localStorage.getItem('facturas.json')) || [];
        this.ventas = JSON.parse(localStorage.getItem('ventas.json')) || [];
        this.configuracion = this.initConfiguracion();
        this.init();
    }

    init() {
        this.configurarEventos();
        this.cargarFacturaActual();
        this.renderizarListaFacturas();
        this.actualizarEstadisticas();
    }

    initConfiguracion() {
        return {
            empresa: {
                nombre: 'Cafetería Cesde',
                eslogan: 'Donde el conocimiento se mezcla con buen café',
                nit: '900.123.456-7',
                direccion: 'Calle 50 #46-36, Medellín, Antioquia',
                telefono: '(604) 444-5555',
                email: 'equipocesde25@gmail.com',
                regimen: 'Responsable del IVA'
            },
            dian: {
                resolucion: '18764003716532',
                fecha: '15/01/2025',
                rangoDesde: 'FAC-00001',
                rangoHasta: 'FAC-99999',
                vigencia: '24 meses'
            }
        };
    }

    configurarEventos() {
        // Botones de acción
        const btnGenerar = document.getElementById('btn-generar-factura');
        const btnImprimir = document.getElementById('btn-imprimir');
        const btnDescargar = document.getElementById('btn-descargar-pdf');
        const btnBuscar = document.getElementById('btn-buscar-factura');

        if (btnGenerar) {
            btnGenerar.addEventListener('click', () => this.generarFactura());
        }

        if (btnImprimir) {
            btnImprimir.addEventListener('click', () => this.imprimirFactura());
        }

        if (btnDescargar) {
            btnDescargar.addEventListener('click', () => this.descargarPDF());
        }

        if (btnBuscar) {
            btnBuscar.addEventListener('click', () => this.buscarFactura());
        }

        // Campo de búsqueda con Enter
        const inputBusqueda = document.getElementById('busqueda-factura');
        if (inputBusqueda) {
            inputBusqueda.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') {
                    this.buscarFactura();
                }
            });
        }
    }

    cargarFacturaActual() {
        // Verificar si hay productos en el carrito guardados para facturar
        const ventaData = JSON.parse(localStorage.getItem('venta_actual.json') || '{}');
        const productosVenta = ventaData.productos || [];
        const metodoPago = ventaData.metodoPago || 'Efectivo';
        const efectivoRecibido = ventaData.efectivoPago || 0.0;
        const clienteId = ventaData.cliente;
        
        if (productosVenta.length > 0) {
            // Obtener datos del cliente seleccionado
            const clienteData = clienteId ? this.obtenerDatosCliente(clienteId) : { nombre: 'Cliente General', documento: 'No especificado', email: '', telefono: '', direccion: '' };

            // Crear items con cantidades correctas
            const items = productosVenta.map(p => ({
                nombre: p.nombre,
                cantidad: p.cantidad || 1,
                precio: p.precio,
                subtotal: p.precio * (p.cantidad || 1)
            }));

            // Calcular subtotal y total
            const subtotal = items.reduce((acc, item) => acc + item.subtotal, 0);

            // Crear una factura didáctica con los productos seleccionados
            const numeroFactura = this.generarNumeroFactura();
            let descuentoValor = (subtotal*clienteId.descuentoAplicable)
            const descuentoCliente = clienteId.descuentoAplicable*100
            let cambio = 0
            descuentoValor = Math.round(descuentoValor / 50) * 50;
            const total_factura = subtotal - descuentoValor
            if (metodoPago==='Efectivo'){
                cambio = efectivoRecibido-total_factura
            }
            const factura = {
                id: numeroFactura,
                numero: numeroFactura,
                fecha: new Date().toISOString(),
                fechaFormateada: new Date().toLocaleDateString('es-CO'),
                horaFormateada: new Date().toLocaleTimeString('es-CO'),
                vendedor: { nombre: 'Vendedor' },
                cliente: clienteData,
                items: items,
                subtotal: subtotal,
                descuento_cliente:descuentoCliente,
                descuento: descuentoValor,
                total: total_factura,
                metodoPago,
                montoRecibido: efectivoRecibido,
                cambio:  cambio,
                observaciones: '',
                estado: 'generada'
            };
            console.log(factura);
            this.renderizarFactura(factura);
            this.guardarFactura(factura); // Guardar la factura generada
            localStorage.removeItem('venta_actual.json');
            
        } else {
            this.mostrarFacturaVacia();
        }
    }

    generarFacturaDesdeVenta(ventaId) {
        //console.log('Generando factura desde venta:', ventaId);
        const venta = this.ventas.find(v => v.id === ventaId);
        
        if (!venta) {
            console.error('Venta no encontrada:', ventaId);
            this.mostrarError('Venta no encontrada');
            return;
        }

        //console.log('Venta encontrada:', venta);
        const factura = this.crearFactura(venta);
        //console.log('Factura creada:', factura);
        this.renderizarFactura(factura);
        this.guardarFactura(factura);
    }

    crearFactura(venta) {
        const numeroFactura = this.generarNumeroFactura();
        
        return {
            id: numeroFactura,
            numero: numeroFactura,
            fecha: new Date().toISOString(),
            fechaFormateada: new Date().toLocaleDateString('es-CO'),
            horaFormateada: new Date().toLocaleTimeString('es-CO'),
            venta: venta,
            cliente: this.obtenerDatosCliente(venta.cliente || venta.idCliente),
            vendedor: this.obtenerDatosVendedor(venta.vendedor),
            items: venta.items,
            subtotal: venta.subtotal,
            descuento: venta.descuentoMonto,
            total: venta.total,
            metodoPago: venta.metodoPago,
            montoRecibido: venta.montoRecibido,
            cambio: venta.cambio,
            observaciones: venta.observaciones,
            estado: 'generada'
        };
    }

    generarNumeroFactura() {
        const correlativo = (this.facturas.length + 1).toString().padStart(5, '0');
        return `FAC-${correlativo}`;
    }

    obtenerDatosCliente(idCliente) {
        //console.log('Buscando datos de cliente con ID:', idCliente);
        
        // Buscar en el sistema de registro
        const clientesRegistro = JSON.parse(localStorage.getItem('clientes_cafeteria.json')) || {};
        //console.log('Clientes en registro:', clientesRegistro);
        
        // Buscar cliente en el sistema de registro
        let cliente = Object.values(clientesRegistro).find(c => c.clienteID === idCliente.clienteID);
        //console.log('Cliente encontrado en registro:', cliente);
        
        if (cliente && cliente.clienteID) {
            return {
                id: cliente.clienteID,
                nombre: `${cliente.nombres} ${cliente.apellidos}`,
                documento: `${cliente.tipoDocumento} ${cliente.numDocumento}`,
                email: cliente.correoElectronico,
                telefono: cliente.telefono,
                desucentoAplicable:cliente.descuentoAplicable
            };
        }
        
        // Si no se encuentra, crear un cliente genérico
        //console.log('Cliente no encontrado, creando genérico para ID:', idCliente);
        return {
            id: idCliente,
            nombre: 'Cliente General',
            documento: 'No especificado',
            email: 'No especificado',
            telefono: 'No especificado',
            direccion: 'No especificada'
        };
    }

    obtenerDatosVendedor(idVendedor) {
        return {
            id: idVendedor,
            nombre: `Vendedor ${idVendedor}`,
            documento: 'N/A'
        };
    }

    renderizarFactura(factura) {
        //console.log('Renderizando factura:', factura);
        const container = document.getElementById('factura-content');
        
        if (!container) {
            console.error('Contenedor factura-content no encontrado');
            return;
        }

        const htmlFactura = this.generarHTMLFactura(factura);
        container.innerHTML = htmlFactura;
        
        // Actualizar título de la página
        document.title = `Factura ${factura.numero} - Cafetería Cesde`;
    }

    generarHTMLFactura(factura) {
        //console.log('Generando HTML para factura:', factura);
        //console.log('Cliente en factura:', factura.cliente);
        //console.log('Items en factura:', factura.items);
        //console.log('Configuración empresa:', this.configuracion.empresa);
        
        // Verificar que todos los datos estén presentes
        if (!factura.cliente) {
            console.error('Error: factura.cliente es undefined');
            return '<div class="error">Error: Datos de cliente no disponibles</div>';
        }
        
        if (!factura.items || factura.items.length === 0) {
            console.error('Error: factura.items está vacío o undefined');
            return '<div class="error">Error: No hay productos en la factura</div>';
        }
        
        return `
            <div class="factura">
                <div class="factura-header">
                    <div class="empresa-info">
                        <h1>🧾 FACTURA DE VENTA</h1>
                        <h2>${this.configuracion.empresa.nombre}</h2>
                        <p class="eslogan-factura">"${this.configuracion.empresa.eslogan}"</p>
                    </div>
                    <div class="logo-factura">
                        <img src="Images/cafe cesde logo.jpg" alt="Logo Cafetería Cesde">
                    </div>
                </div>

                <div class="empresa-detalles">
                    <div class="empresa-datos">
                        <h3>📍 Información de la Empresa</h3>
                        <p><strong>NIT:</strong> ${this.configuracion.empresa.nit}</p>
                        <p><strong>Dirección:</strong> ${this.configuracion.empresa.direccion}</p>
                        <p><strong>Teléfono:</strong> ${this.configuracion.empresa.telefono}</p>
                        <p><strong>Email:</strong> ${this.configuracion.empresa.email}</p>
                        <p><strong>Régimen:</strong> ${this.configuracion.empresa.regimen}</p>
                    </div>
                    <div class="resolucion-dian">
                        <h3>Resolución DIAN</h3>
                        <p><strong>No. Resolución:</strong> ${this.configuracion.dian.resolucion}</p>
                        <p><strong>Fecha:</strong> ${this.configuracion.dian.fecha}</p>
                        <p><strong>Rango Autorizado:</strong></p>
                        <p>Desde: ${this.configuracion.dian.rangoDesde}</p>
                        <p>Hasta: ${this.configuracion.dian.rangoHasta}</p>
                        <p><strong>Vigencia:</strong> ${this.configuracion.dian.vigencia}</p>
                    </div>
                </div>

                <div class="factura-info">
                    <div class="factura-datos">
                        <h3>📄 Datos de la Factura</h3>
                        <p><strong>Número:</strong> ${factura.numero}</p>
                        <p><strong>Fecha:</strong> ${factura.fechaFormateada}</p>
                        <p><strong>Hora:</strong> ${factura.horaFormateada}</p>
                        <p><strong>Vendedor:</strong> ${factura.vendedor.nombre}</p>
                    </div>
                    <div class="cliente-datos">
                        <h3>👤 Datos del Cliente</h3>
                        <p><strong>Cliente:</strong> ${factura.cliente.nombre}</p>
                        <p><strong>Documento:</strong> ${factura.cliente.documento}</p>
                        <p><strong>Email:</strong> ${factura.cliente.email}</p>
                        <p><strong>Teléfono:</strong> ${factura.cliente.telefono}</p>
                    </div>
                </div>

                <div class="productos-factura">
                    <h3>🛒 Productos</h3>
                    <table class="tabla-productos">
                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th>Cantidad</th>
                                <th>Precio Unit.</th>
                                <th>Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${factura.items.map(item => `
                                <tr>
                                    <td>${item.nombre}</td>
                                    <td>${item.cantidad}</td>
                                    <td>$${item.precio.toLocaleString('es-CO')}</td>
                                    <td>$${item.subtotal.toLocaleString('es-CO')}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="totales-factura">
                    <div class="totales-detalle">
                        <p><strong>Subtotal:</strong> $${factura.subtotal.toLocaleString('es-CO')}</p>
                        ${factura.descuento > 0 ? `<p><strong>Descuento ${factura.descuento_cliente}%:</strong> -$${factura.descuento.toLocaleString('es-CO')}</p>` : ''}
                        <p class="total-final"><strong>TOTAL:</strong> $${factura.total.toLocaleString('es-CO')}</p>
                    </div>
                </div>

                <div class="pago-info">
                    <h3>💳 Información de Pago</h3>
                    <p><strong>Método de Pago:</strong> ${factura.metodoPago}</p>
                    
                    ${factura.metodoPago === 'Efectivo' ? `
                        <p><strong>Monto Recibido:</strong> $${factura.montoRecibido.toLocaleString('es-CO')}</p>
                        <p><strong>Cambio:</strong> $${factura.cambio.toLocaleString('es-CO')}</p>
                    ` : ''}
                    ${factura.observaciones ? `<p><strong>Observaciones:</strong> ${factura.observaciones}</p>` : ''}
                </div>

                <div class="factura-footer">
                    <p>¡Gracias por su compra!</p>
                    <p>Esta factura fue generada automáticamente</p>
                    <p>Fecha de generación: ${new Date().toLocaleString('es-CO')}</p>
                </div>
            </div>
        `;
    }

    mostrarFacturaVacia() {
        const container = document.getElementById('factura-content');
        if (!container) return;

        container.innerHTML = `
            <div class="factura-vacia">
                <div class="mensaje-vacio">
                    <h2>📄 No hay factura para mostrar</h2>
                    <p>Seleccione una factura existente o genere una nueva desde el sistema de compras.</p>
                    <div class="acciones-vacio">
                        <a href="productos.html" class="btn-primary">🛒 Ir a Compras</a>
                        
                    </div>
                </div>
            </div>
        `;
    }

    renderizarListaFacturas() {
        const container = document.getElementById('lista-facturas');
        if (!container) return;

        if (this.facturas.length === 0) {
            container.innerHTML = `
                <div class="sin-facturas">
                    <p>No hay facturas generadas</p>
                    <a href="productos.html" class="btn-primary">🛒 Crear Primera Venta</a>
                </div>
            `;
            return;
        }

        const facturas = this.facturas.slice().reverse(); // Mostrar las más recientes primero
        
        container.innerHTML = `
            <h3>Facturas Recientes</h3>
            <div class="facturas-lista">
                ${facturas.map(factura => `
                    <div class="factura-item" onclick="sistemaFacturacion.cargarFactura('${factura.id}')">
                        <div class="factura-item-header">
                            <strong>${factura.numero}</strong>
                            <span class="fecha">${factura.fechaFormateada}</span>
                        </div>
                        <div class="factura-item-body">
                            <p>Cliente: ${factura.cliente.nombre}</p>
                            <p>Total: $${factura.total.toLocaleString('es-CO')}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    guardarFactura(factura) {
        const index = this.facturas.findIndex(f => f.id === factura.id);
        
        if (index >= 0) {
            this.facturas[index] = factura;
        } else {
            this.facturas.push(factura);
        }
        
        localStorage.setItem('facturas.json', JSON.stringify(this.facturas));
        this.renderizarListaFacturas();
        this.actualizarEstadisticas();
    }

    cargarFactura(facturaId) {
        //console.log('Cargando factura con ID:', facturaId);
        //console.log('Facturas disponibles:', this.facturas);
        
        const factura = this.facturas.find(f => f.id === facturaId);
        
        if (!factura) {
            //console.log('Factura no encontrada con ID:', facturaId);
            this.mostrarError('Factura no encontrada');
            return;
        }
        
        //console.log('Factura encontrada:', factura);
        this.renderizarFactura(factura);
    }

    buscarFactura() {
        const termino = document.getElementById('busqueda-factura')?.value;

        if (!termino) {
            this.mostrarError('Ingrese un criterio de búsqueda');
            return;
        }

        //console.log('Buscando facturas con término:', termino);
        //console.log('Facturas disponibles:', this.facturas);
        //console.log('Ventas disponibles:', this.ventas);

        // Buscar por múltiples criterios
        
        
                
        let factura = this.facturas.filter(f => {
            // Buscar por número de factura
            if (f.numero && f.numero.toLowerCase().includes(termino.toLowerCase())) {
                return true;
            }

            // Buscar por ID de factura
            if (f.id && f.id.toLowerCase().includes(termino.toLowerCase())) {
                return true;
            }

            // Buscar por ID de cliente
            if (f.venta && f.venta.idCliente === termino) {
                return true;
            }

            // Buscar por información del cliente
            if (f.cliente) {
                if (f.cliente.id === termino ||
                    f.cliente.email === termino ||
                    f.cliente.nombre?.toLowerCase().includes(termino.toLowerCase())) {
                    return true;
                }
            }
            

            return false;
        });
        
        const modalFacturas = document.getElementById('modal-facturas-disponibles')
        modalFacturas.innerHTML = ''
        modalFacturas.style.display = 'flex' 

        if (factura.length==0){
            const div = document.createElement('div');
            const mensajeNoFact = document.createElement('span')
            mensajeNoFact.textContent = 'No hay facturas'
            const cancelarSeleccionarFacturaBoton = document.createElement('button')
            cancelarSeleccionarFacturaBoton.textContent = 'Cancelar'   
            modalFacturas.appendChild(mensajeNoFact)
            modalFacturas.appendChild(cancelarSeleccionarFacturaBoton)
            cancelarSeleccionarFacturaBoton.addEventListener('click',() =>{
                modalFacturas.style.display = 'none'
            })

        } else{
            factura.forEach((factura, index) => {
                const div = document.createElement('div');
                const facturasRadioinput = document.createElement('input')
                facturasRadioinput.type = 'radio'
                facturasRadioinput.value = factura.id
                facturasRadioinput.name = 'facturas-disponibles-seleccion'
                facturasRadioinput.id =  factura.id
                if (index === 0) {
                    facturasRadioinput.checked = true;
                }
                const facturasLabelInput = document.createElement('label')
                facturasLabelInput.textContent = factura.id
                facturasLabelInput.htmlFor = factura.id            
                div.appendChild(facturasRadioinput)
                div.appendChild(facturasLabelInput)
                modalFacturas.appendChild(div);
            });

            const seleccionarFacturaBoton = document.createElement('button')
            seleccionarFacturaBoton.textContent = 'Mostrar Factura' 
            const cancelarSeleccionarFacturaBoton = document.createElement('button')
            cancelarSeleccionarFacturaBoton.textContent = 'Cancelar'       
            modalFacturas.appendChild(seleccionarFacturaBoton)
            modalFacturas.appendChild(cancelarSeleccionarFacturaBoton)

            seleccionarFacturaBoton.addEventListener('click',() =>{
                const seleccionado = document.querySelector('input[name="facturas-disponibles-seleccion"]:checked');           
                this.cargarFactura(seleccionado.value);
                modalFacturas.style.display = 'none'
            })
            cancelarSeleccionarFacturaBoton.addEventListener('click',() =>{
                modalFacturas.style.display = 'none'
            })

        }
        


        // if (factura) {
        //     //console.log('✅ FACTURA ENCONTRADA:', factura);

        //     // RENDERIZAR FACTURA CON DEBUGGING
        //     this.renderizarFactura(factura);

        //     // FORZAR VISIBILIDAD
        //     const container = document.getElementById('factura-content');
        //     const listaContainer = document.getElementById('lista-facturas');

        //     //console.log('📦 Container factura-content encontrado:', !!container);
        //     //console.log('📦 Container lista-facturas encontrado:', !!listaContainer);

        //     if (container) {
        //         container.style.display = 'block';
        //         container.style.visibility = 'visible';
        //         container.style.opacity = '1';
        //         //console.log('🎨 Estilos forzados en factura-content');
        //     }

        //     this.mostrarInfo(`Factura ${factura.numero} encontrada`);
        // } else {
        //     // Buscar cliente en el registro de clientes
        //     const clientes = JSON.parse(localStorage.getItem('clientes_cafeteria.json') || '{}');
        //     let clienteEncontrado = Object.values(clientes).find(c =>
        //         c.clienteID === termino ||
        //         c.nombres.toLowerCase().includes(termino.toLowerCase()) ||
        //         c.apellidos.toLowerCase().includes(termino.toLowerCase()) ||
        //         `${c.nombres} ${c.apellidos}`.toLowerCase().includes(termino.toLowerCase())
        //     );

        //     if (clienteEncontrado) {
        //         //console.log('Cliente encontrado:', clienteEncontrado);

        //         // Buscar facturas asociadas al cliente
        //         const facturasCliente = this.facturas.filter(f =>
        //             f.cliente && f.cliente.id === clienteEncontrado.clienteID
        //         );

        //         if (facturasCliente.length > 0) {
        //             // Mostrar lista de facturas del cliente
        //             this.mostrarFacturasCliente(clienteEncontrado, facturasCliente);
        //             this.mostrarInfo(`Se encontraron ${facturasCliente.length} factura(s) para el cliente ${clienteEncontrado.nombres} ${clienteEncontrado.apellidos}`);
        //         } else {
        //             // Mostrar mensaje de cliente encontrado pero sin facturas
        //             this.mostrarClienteSinFacturas(clienteEncontrado);
        //             this.mostrarInfo(`Cliente encontrado: ${clienteEncontrado.nombres} ${clienteEncontrado.apellidos} (ID: ${clienteEncontrado.clienteID}), pero no tiene facturas registradas`);
        //         }
        //     } else {
        //         // Si no encuentra factura directa ni cliente, buscar venta y generar factura
        //         //console.log('No se encontró factura ni cliente, buscando venta...');
        //         const venta = this.ventas.find(v => v.idCliente === termino || v.id === termino);

        //         if (venta) {
        //             //console.log('Venta encontrada, generando factura:', venta);
        //             this.generarFacturaDesdeVenta(venta.id);
        //             this.mostrarInfo(`Factura generada para la venta del cliente ${termino}`);
        //         } else {
        //             this.mostrarError('No se encontró factura, cliente ni venta para el criterio de búsqueda: ' + termino);
        //         }
        //     }
        // }
    }

    actualizarEstadisticas() {
        const totalFacturas = this.facturas.length;
        const hoy = new Date().toDateString();
        const facturasHoy = this.facturas.filter(f => 
            new Date(f.fecha).toDateString() === hoy
        ).length;
        
        const fechaSemana = new Date();
        fechaSemana.setDate(fechaSemana.getDate() - 7);
        const facturasSemana = this.facturas.filter(f => 
            new Date(f.fecha) >= fechaSemana
        ).length;

        // Actualizar elementos del DOM
        const totalElement = document.getElementById('total-facturas');
        const hoyElement = document.getElementById('facturas-hoy');
        const semanaElement = document.getElementById('facturas-semana');

        if (totalElement) totalElement.textContent = totalFacturas;
        if (hoyElement) hoyElement.textContent = facturasHoy;
        if (semanaElement) semanaElement.textContent = facturasSemana;
    }

    imprimirFactura() {
        // Verificar si hay una factura cargada
        const facturaContent = document.getElementById('factura-content');
        const factura = facturaContent.querySelector('.factura');
        
        if (!factura) {
            this.mostrarError('No hay ninguna factura cargada para imprimir');
            return;
        }
        
        // Detectar si la factura es muy larga (muchos productos)
        const productosTabla = factura.querySelector('.tabla-productos tbody');
        if (productosTabla && productosTabla.children.length > 15) {
            // Agregar clase para facturas largas
            factura.classList.add('factura-larga');
        }
        
        // Mensaje previo
        console.log('Preparando impresión de factura...');
        const header = document.querySelector('.page-header');
        if (header) {
            header.style.display = 'none';  // Asegura que la cabecera no se imprima
        }
        factura.style.pageBreakBefore = "always";
        // Pequeño delay para asegurar que los estilos se apliquen
        setTimeout(() => {
            window.print();
            
            // Remover clase después de imprimir
            setTimeout(() => {
                factura.classList.remove('factura-larga');
            }, 500);
        }, 100);
    }

    descargarPDF() {
        this.mostrarInfo('Función de descarga PDF en desarrollo');
    }

    mostrarError(mensaje) {
        console.error('Error:', mensaje);
        alert('Error: ' + mensaje);
    }

    mostrarInfo(mensaje) {
        //console.log('Info:', mensaje);
        alert('Info: ' + mensaje);
    }

    // Método para debugging
    debug_mostrarDatos() {
        //console.log('=== DEBUG FACTURACIÓN ===');
        //console.log('Facturas:', this.facturas);
        //console.log('Ventas:', this.ventas);
        //console.log('Clientes registro:', JSON.parse(localStorage.getItem('clientes_cafeteria.json')));
        //console.log('========================');
    }

    // Mostrar lista de facturas de un cliente específico
    mostrarFacturasCliente(cliente, facturas) {
        const container = document.getElementById('factura-content');
        if (!container) return;

        const html = `
            <div class="facturas-cliente">
                <h2>Facturas del Cliente</h2>
                <div class="cliente-info">
                    <h3>👤 ${cliente.nombres} ${cliente.apellidos}</h3>
                    <p><strong>ID:</strong> ${cliente.clienteID}</p>
                    <p><strong>Documento:</strong> ${cliente.tipoDocumento} ${cliente.numDocumento}</p>
                    <p><strong>Email:</strong> ${cliente.correoElectronico}</p>
                </div>
                <div class="lista-facturas-cliente">
                    ${facturas.map(factura => `
                        <div class="factura-item-cliente" onclick="sistemaFacturacion.cargarFactura('${factura.id}')">
                            <div class="factura-header">
                                <strong>${factura.numero}</strong>
                                <span class="fecha">${factura.fechaFormateada}</span>
                            </div>
                            <div class="factura-detalles">
                                <p>Total: $${factura.total.toLocaleString('es-CO')}</p>
                                <p>Método de pago: ${factura.metodoPago}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="acciones-cliente">
                    <button onclick="sistemaFacturacion.mostrarFacturaVacia()" class="btn-secondary">← Volver</button>
                </div>
            </div>
        `;

        container.innerHTML = html;
    }

    // Mostrar mensaje cuando cliente no tiene facturas
    mostrarClienteSinFacturas(cliente) {
        const container = document.getElementById('factura-content');
        if (!container) return;

        const html = `
            <div class="cliente-sin-facturas">
                <h2>Cliente Encontrado</h2>
                <div class="cliente-info">
                    <h3>👤 ${cliente.nombres} ${cliente.apellidos}</h3>
                    <p><strong>ID:</strong> ${cliente.clienteID}</p>
                    <p><strong>Documento:</strong> ${cliente.tipoDocumento} ${cliente.numDocumento}</p>
                    <p><strong>Email:</strong> ${cliente.correoElectronico}</p>
                </div>
                <div class="mensaje-sin-facturas">
                    <p>Este cliente no tiene facturas registradas en el sistema.</p>
                    <p>Puede crear una nueva venta para este cliente desde el menú de productos.</p>
                </div>
                <div class="acciones-cliente">
                    <a href="productos.html" class="btn-primary">🛒 Crear Nueva Venta</a>
                    <button onclick="sistemaFacturacion.mostrarFacturaVacia()" class="btn-secondary">← Volver</button>
                </div>
            </div>
        `;

        container.innerHTML = html;
    }
}

// Auto-inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('factura-content') || document.getElementById('lista-facturas')) {
        window.sistemaFacturacion = new SistemaFacturacion();
        
        // Agregar función de debug global
        window.debugFacturacion = () => {
            window.sistemaFacturacion.debug_mostrarDatos();
        };
    }
});

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SistemaFacturacion;
}