// components/recoverPassword.js
export function recoverPasswordComponent() {
  return `
  <section class="container my-4" id="recoverPasswordContainer">
    <div class="row justify-content-center">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title text-center">Recuperar Contraseña</h5>
            <form id="recoverForm" novalidate>
              <div class="mb-3">
                <label for="recoverEmail" class="form-label">Correo electrónico</label>
                <input type="email" id="recoverEmail" class="form-control" required>
                <div class="invalid-feedback">Ingresa un correo válido.</div>
              </div>
              <div class="d-grid mb-2">
                <button class="btn btn-warning" type="submit">Enviar instrucciones</button>
              </div>
            </form>
            <div class="d-grid">
              <button class="btn btn-secondary" id="backToCatalogBtn">Volver al catálogo</button>
            </div>
            <div id="recoverAlert" class="mt-3"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}
