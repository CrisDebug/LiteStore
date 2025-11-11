# Bitácora de Desarrollo - LiteStore

## Semana 3 – Construyendo el FrontEnd Completo

### 1. Creación de la estructura de proyecto
- Carpeta principal: `LiteStore_tienda`
- Subcarpetas:
  - `components` → para los componentes reutilizables (`navbar.js`, `auth.js`, `home.js`)
  - `js` → para lógica JS (`main.js`, `catalogo.js`, `authService.js`)
  - `css` → para estilos propios (`styles.css`)
- `index.html` como punto de entrada.
- Se implementó carga de Bootstrap vía CDN para CSS y JS.

---

### 2. Implementación del Navbar
- Navbar responsive con Bootstrap.
- Elementos:
  - Productos
  - Carrito
  - Login/Register dinámico según estado del usuario.
- Logout integrado y actualizado dinámicamente.
- Funcionalidad: muestra nombre del usuario logueado y botón de logout.

---

### 3. Catálogo de productos
- Componente `catalogo.js` que recibe un arreglo de productos.
- Renderiza tarjetas con imagen, nombre, descripción, precio y botón “Agregar al carrito”.
- Responsivo mediante grid de 12 columnas de Bootstrap.

---

### 4. Autenticación (Login y Registro)
- Componente `auth.js` con pestañas de Login y Registro.
- Validaciones:
  - Email correcto con regex.
  - Nombre mínimo 2 caracteres.
  - Clave mínimo 6 caracteres.
- `authService.js` para manejar usuarios en `localStorage`.
- Registro inicia sesión automáticamente.
- Login valida credenciales y actualiza navbar y contenido dinámicamente.

---

### 5. Recuperación de contraseña
- Se agregó un componente visual de recuperación de contraseña dentro de `auth.js`.
- Flujo:
  - El usuario puede hacer clic en “¿Olvidaste tu contraseña?”.
  - Se muestra un formulario donde ingresa su email.
  - Se valida el formato del email.
  - Se simula envío de recuperación (solo demo, sin backend).
- Después de enviar, se muestra mensaje de éxito o error según corresponda.
- Se añadió botón “Volver al catálogo” para regresar al contenido principal.

---

### 6. Persistencia y flujo SPA
- Renderizado dinámico de:
  - Navbar
  - Catálogo
  - AuthComponent
  - Recuperación de contraseña
- Actualización de navbar y contenido sin recargar la página.
- Carrito pendiente de integrar persistencia por usuario.

---

### 7. Pendientes
- Integrar funcionalidad completa del carrito.
- Crear perfil de usuario.
- Optimizar flujo SPA y UX/UI.
- Preparar video Kaltura y repositorio GitHub.

---

**Notas:**  
- Proyecto construido en **JavaScript puro**, HTML5, CSS3, Bootstrap.  
- Uso de `localStorage` para manejar usuarios y sesión de manera simple (solo demo).  
- Validaciones realizadas con JS y feedback visual usando clases de Bootstrap (`is-invalid`, `alert`).
