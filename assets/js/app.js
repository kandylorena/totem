let productosData = []; 
let carrito = [];

const productosGrid = document.getElementById('productos-grid');
const carritoItemsContenedor = document.getElementById('carrito-items');
const totalPrecioElemento = document.getElementById('total-precio');

// 1. Cargar productos (IMPORTANTE: Verifica que el archivo sea .json)
async function cargarProductos() {
    try {
        // Usamos ruta relativa al index.html
        const respuesta = await fetch('./assets/js/productos.json'); 
        if (!respuesta.ok) throw new Error("No se pudo cargar el JSON");
        
        productosData = await respuesta.json();
        renderizarProductos(productosData);
        configurarFiltros(); 
    } catch (error) {
        console.error("Error:", error);
        productosGrid.innerHTML = `<p style="color:red">Error al cargar el menú. Asegúrate de usar Live Server.</p>`;
    }
}

// 2. Renderizar productos
function renderizarProductos(items) {
    productosGrid.innerHTML = '';
    items.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}" onerror="this.src='https://via.placeholder.com/150?text=Comida'">
            <h3>${prod.nombre}</h3>
            <p>$${prod.precio.toFixed(2)}</p>
            <button onclick="agregarAlCarrito(${prod.id})">Añadir</button>
        `;
        productosGrid.appendChild(div);
    });
}

// 3. Filtros de categorías
function configurarFiltros() {
    const botones = document.querySelectorAll('.cat-btn');
    botones.forEach(btn => {
        btn.addEventListener('click', () => {
            botones.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const categoria = btn.dataset.cat;
            const filtrados = categoria === 'todas' 
                ? productosData 
                : productosData.filter(p => p.categoria === categoria);
            renderizarProductos(filtrados);
        });
    });
}

// 4. Carrito
window.agregarAlCarrito = (id) => {
    const producto = productosData.find(p => p.id === id);
    const itemEnCarrito = carrito.find(item => item.id === id);
    
    if (itemEnCarrito) {
        itemEnCarrito.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    actualizarInterfazCarrito();
};

function actualizarInterfazCarrito() {
    carritoItemsContenedor.innerHTML = '';
    let total = 0;

    carrito.forEach(item => {
        total += item.precio * item.cantidad;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="item-info">
                <strong>${item.nombre}</strong>
                <span>${item.cantidad} x $${item.precio.toFixed(2)}</span>
            </div>
            <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
        `;
        carritoItemsContenedor.appendChild(div);
    });
    totalPrecioElemento.innerText = `$${total.toFixed(2)}`;
}

cargarProductos();