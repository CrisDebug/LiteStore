import { AuthService } from '../js/authService.js';

export function navbar(user = null) {
  return `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <a class="navbar-brand" href="#">LiteStore</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link" href="#" id="showHome">Inicio</a></li>
            <li class="nav-item"><a class="nav-link" href="#" id="showCatalog">Productos</a></li>
            <li class="nav-item"><a class="nav-link" href="#" id="showCart">Carrito</a></li>
            ${user ? `<li class="nav-item"><span class="nav-link">Hola, ${user.nombre}</span></li>
                       <li class="nav-item"><button class="btn btn-sm btn-light" id="logoutBtn">Logout</button></li>` : ''}
          </ul>
        </div>
      </div>
    </nav>
  `;
}
