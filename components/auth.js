export function authComponent() {
  return `
  <section class="container my-4" id="authComponentContainer">
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title text-center">Acceso LiteStore</h5>
            <ul class="nav nav-tabs mb-3" id="authTabs" role="tablist">
              <li class="nav-item" role="presentation">
                <button class="nav-link active" id="login-tab" data-bs-toggle="tab" data-bs-target="#login" type="button" role="tab">Login</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" id="register-tab" data-bs-toggle="tab" data-bs-target="#register" type="button" role="tab">Registro</button>
              </li>
            </ul>

            <div class="tab-content" id="authTabsContent">
              <div class="tab-pane fade show active" id="login" role="tabpanel">
                <form id="loginForm" novalidate>
                  <div class="mb-3">
                    <label for="loginEmail" class="form-label">Email</label>
                    <input type="email" id="loginEmail" class="form-control" required>
                    <div class="invalid-feedback">Ingresa un correo válido.</div>
                  </div>
                  <div class="mb-3">
                    <label for="loginClave" class="form-label">Clave</label>
                    <input type="password" id="loginClave" class="form-control" required>
                    <div class="invalid-feedback">Ingresa tu clave.</div>
                  </div>
                  <div class="d-grid">
                    <button class="btn btn-primary" type="submit">Ingresar</button>
                  </div>
                  <div class="text-end mt-2">
                      <a href="#" id="forgotPasswordLink">¿Olvidaste tu contraseña?</a>
                  </div>
                </form>
              </div>

              <div class="tab-pane fade" id="register" role="tabpanel">
                <form id="registerForm" novalidate>
                  <div class="mb-3">
                    <label for="regNombre" class="form-label">Nombre</label>
                    <input type="text" id="regNombre" class="form-control" required minlength="2">
                    <div class="invalid-feedback">Ingresa tu nombre (mín. 2 caracteres).</div>
                  </div>
                  <div class="mb-3">
                    <label for="regEmail" class="form-label">Email</label>
                    <input type="email" id="regEmail" class="form-control" required>
                    <div class="invalid-feedback">Correo inválido.</div>
                  </div>
                  <div class="mb-3">
                    <label for="regClave" class="form-label">Clave</label>
                    <input type="password" id="regClave" class="form-control" required minlength="6">
                    <div class="invalid-feedback">Mínimo 6 caracteres.</div>
                  </div>
                  <div class="d-grid">
                    <button class="btn btn-success" type="submit">Crear cuenta</button>
                  </div>
                </form>
              </div>
            </div>

            <div id="authAlert" class="mt-3"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}
