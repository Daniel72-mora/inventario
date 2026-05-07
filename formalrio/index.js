let productos = JSON.parse(localStorage.getItem('productos') || '[]');

        const formulario = document.getElementById('formulario');
        const inputNombre = document.getElementById('nombre');
        const inputPrecio = document.getElementById('precio');
        const inputCantidad = document.getElementById('cantidad');
        const cuerpoTabla = document.getElementById('cuerpoTabla');
        const textoVacio = document.getElementById('vacio');
        const totalProductos = document.getElementById('totalProductos');
        const valorTotal = document.getElementById('valorTotal');
        const jsonSalida = document.getElementById('jsonSalida');

        function guardar() {
            localStorage.setItem('productos', JSON.stringify(productos));
        }

        function moneda(n) {
            return '$' + n.toFixed(2);
        }

        function render() {
            cuerpoTabla.innerHTML = '';
            textoVacio.style.display = productos.length ? 'none' : '';
            jsonSalida.textContent = JSON.stringify(productos, null, 2);

            let unidades = 0;
            let valor = 0;

            for (let i = 0; i < productos.length; i++) {
                const p = productos[i];
                const sub = p.precio * p.cantidad;
                unidades += p.cantidad;
                valor += sub;

                const fila = document.createElement('tr');

                fila.innerHTML =
                    '<td>' + (i + 1) + '</td>' +
                    '<td>' + p.nombre + '</td>' +
                    '<td>' + moneda(p.precio) + '</td>' +
                    '<td>' + p.cantidad + '</td>' +
                    '<td>' + moneda(sub) + '</td>' +
                    '<td><button class="btn-eliminar" data-id="' + i + '">&times;</button></td>';

                cuerpoTabla.appendChild(fila);
            }

            totalProductos.textContent = unidades;
            valorTotal.textContent = moneda(valor);
        }

        cuerpoTabla.addEventListener('click', function (e) {
            const btn = e.target.closest('.btn-eliminar');
            if (!btn) return;

            const index = parseInt(btn.dataset.id, 10);
            productos.splice(index, 1);
            guardar();
            render();
        });

        formulario.addEventListener('submit', function (e) {
            e.preventDefault();

            const nombre = inputNombre.value.trim();
            const precio = parseFloat(inputPrecio.value);
            const cantidad = parseInt(inputCantidad.value, 10);

            if (!nombre || isNaN(precio) || isNaN(cantidad)) return;

            productos.push({
                nombre: nombre,
                precio: precio,
                cantidad: cantidad
            });

            guardar();
            render();
            formulario.reset();
            inputNombre.focus();
        });

        render();