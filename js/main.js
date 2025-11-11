import { navbar } from '../components/navbar.js';
import { catalogo } from './catalogo.js';
import { authComponent } from '../components/auth.js';
import { AuthService } from './authService.js';

// ---- Productos ----
const productos = [
  {id:1, nombre:"1.juguete ecologico", descripcion:"producto ecologico", precio:3000, img:"img/ecologico.png"},
  {id:2, nombre:"2.juguete para bebe", descripcion:"producto no toxico", precio:6000, img:"img/juguete_ecologico.png"},
  {id:3, nombre:"3.automovil", descripcion:"producto para niños de +2 años", precio:12000, img:"img/autito.png"},
  {id:4, nombre:"4.juego de meza", descripcion:"producto para niños entre 3 y 6 años", precio:15000, img:"img/juegomeza.png"},
  {id:5, nombre:"5.monopolis", descripcion:"producto para niños mayores de 6 años", precio:12500, img:"img/monopoly.png"},
  {id:6, nombre:"6.cartas pokemon", descripcion:"producto para niños mayores de 9 años", precio:14500, img:"img/cartas.png"}
];

// ---- Root ----
const appRoot = document.getElementById('app-root');

// ---- Render inicial ----
updateNavbar();
showCatalog();

// ---- Funciones ----
function showCatalog() {
  appRoot.innerHTML = catalogo(productos);
  bindCartButtons();
}

function showAuth() {
  appRoot.innerHTML = authComponent();
  bindAuthEvents();
}

function updateNavbar() {
  const user = AuthService.currentUser();
  document.getElementById('navbar-container').innerHTML = navbar(user);
  bindNavbarEvents();
}

// ---- Eventos Navbar ----
function bindNavbarEvents() {
  const logoutBtn = document.getElementById('logoutBtn');
  const showCatalogBtn = document.getElementById('showCatalog');
  const showHomeBtn = document.getElementById('showHome');
  const showCartBtn = document.getElementById('showCart');

  if (logoutBtn) logoutBtn.addEventListener('click', () => {
    AuthService.logout();
    updateNavbar();
    showCatalog();
  });

  if (showCatalogBtn) showCatalogBtn.addEventListener('click', showCatalog);
  if (showHomeBtn) showHomeBtn.addEventListener('click', showHome);
  if (showCartBtn) showCartBtn.addEventListener('click', () => {
    if (!AuthService.currentUser()) {
      alert('Debes iniciar sesión para ver tu carrito.');
      showAuth();
    } else {
      alert('Aquí iría tu carrito (demo).');
    }
  });
}

// ---- Eventos Cart ----
function bindCartButtons() {
  const btns = document.querySelectorAll('.add-to-cart');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!AuthService.currentUser()) {
        alert('Debes iniciar sesión para agregar al carrito.');
        showAuth();
      } else {
        alert('Producto agregado al carrito (demo).');
      }
    });
  });
}

// ---- Auth events ----
function bindAuthEvents() {
  function showAlert(msg, type='danger') {
    const alertBox = document.getElementById('authAlert');
    if (alertBox) {
      alertBox.innerHTML = `<div class="alert alert-${type}" role="alert">${msg}</div>`;
      setTimeout(() => alertBox.innerHTML='', 3000);
    }
  }

  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  const forgotLink = document.getElementById('forgotPasswordLink');

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Registro
  if (registerForm) registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('regNombre');
    const email = document.getElementById('regEmail');
    const clave = document.getElementById('regClave');

    [nombre,email,clave].forEach(i => i.classList.remove('is-invalid'));
    let ok = true;
    if (nombre.value.trim().length<2){nombre.classList.add('is-invalid'); ok=false;}
    if (!validateEmail(email.value)){email.classList.add('is-invalid'); ok=false;}
    if (clave.value.length<6){clave.classList.add('is-invalid'); ok=false;}
    if (!ok) return;

    const result = AuthService.register({nombre:nombre.value.trim(), email:email.value.trim(), clave:clave.value});
    if (!result.ok) return showAlert(result.message);

    showAlert('Registro exitoso','success');
    updateNavbar();
    showCatalog();
  });

  // Login
  if (loginForm) loginForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('loginEmail');
    const clave = document.getElementById('loginClave');

    [email,clave].forEach(i=>i.classList.remove('is-invalid'));
    let ok = true;
    if (!validateEmail(email.value)){email.classList.add('is-invalid'); ok=false;}
    if (!clave.value){clave.classList.add('is-invalid'); ok=false;}
    if (!ok) return;

    const result = AuthService.login({email:email.value.trim(), clave:clave.value});
    if (!result.ok) return showAlert(result.message);

    showAlert('Login exitoso','success');
    updateNavbar();
    showCatalog();
  });

  // Recuperar contraseña (demo)
  if (forgotLink) forgotLink.addEventListener('click',(e)=>{
    e.preventDefault();
    alert('Se enviaría un email de recuperación de contraseña (demo).');
  });
}

// ---- Home ----
function showHome() {
  appRoot.innerHTML = `
    <section class="text-center my-5">
      <h1>Bienvenido a LiteStore</h1>
      <p class="lead">Tienda de productos de todo tipo. Explora y disfruta.</p>
    </section>
  `;
}
