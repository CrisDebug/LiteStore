const USERS_KEY = 'lite_users';
const CURRENT_KEY = 'lite_current_user';

export const AuthService = {
  getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },

  saveUsers(list) {
    localStorage.setItem(USERS_KEY, JSON.stringify(list));
  },

  register({ nombre, email, clave }) {
    const users = this.getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'El email ya está registrado.' };
    }
    const newUser = { id: Date.now(), nombre, email, clave };
    users.push(newUser);
    this.saveUsers(users);
    localStorage.setItem(CURRENT_KEY, JSON.stringify({ id: newUser.id, nombre: newUser.nombre, email: newUser.email }));
    return { ok: true, user: newUser };
  },

  login({ email, clave }) {
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.clave === clave);
    if (!user) return { ok: false, message: 'Credenciales incorrectas.' };
    localStorage.setItem(CURRENT_KEY, JSON.stringify({ id: user.id, nombre: user.nombre, email: user.email }));
    return { ok: true, user };
  },

  logout() {
    localStorage.removeItem(CURRENT_KEY);
  },

  currentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_KEY) || 'null');
  }
};
