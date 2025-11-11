export function catalogo(productos = [], user = null) {
  return `
    <div class="row">
      ${productos.map(p => `
        <div class="col-md-4 mb-4">
          <div class="card h-100">
            <img src="${p.img}" class="card-img-top" alt="${p.nombre}">
            <div class="card-body">
              <h5 class="card-title">${p.nombre}</h5>
              <p class="card-text">${p.descripcion}</p>
              <p class="card-text fw-bold">$${p.precio}</p>
              <button class="btn btn-primary addToCartBtn" data-id="${p.id}">
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
