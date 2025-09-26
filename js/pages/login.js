// Página Login
function createLoginPage() {
  const loginPage = createElement('div', 'login-container');
  
  function render(state) {
    loginPage.innerHTML = `
      <div class="login-card">
        <div class="login-header">
          <div style="width: 4rem; height: 4rem; margin: 0 auto 1rem; background-color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
            <i data-lucide="home"></i>
          </div>
          <h2>Bienvenido a UniRooms</h2>
          <p style="color: var(--muted-foreground);">
            Inicia sesión como ${state.userType === 'student' ? 'Estudiante' : 'Propietario'}
          </p>
        </div>
        
        <!-- User Type Toggle -->
        <div style="display: flex; background-color: var(--muted); border-radius: var(--radius); padding: 0.25rem; margin-bottom: 2rem;">
          <button id="login-student-toggle" class="tabs-trigger ${state.userType === 'student' ? 'active' : ''}" style="flex: 1;" data-state="${state.userType === 'student' ? 'active' : ''}">
            <i data-lucide="graduation-cap"></i>
            Estudiante
          </button>
          <button id="login-owner-toggle" class="tabs-trigger ${state.userType === 'owner' ? 'active' : ''}" style="flex: 1;" data-state="${state.userType === 'owner' ? 'active' : ''}">
            <i data-lucide="key"></i>
            Propietario
          </button>
        </div>
        
        <form id="login-form" class="login-form">
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" class="input" placeholder="tu@email.com" required>
          </div>
          
          <div class="form-group">
            <label for="password">Contraseña</label>
            <input type="password" id="password" class="input" placeholder="Tu contraseña" required>
          </div>
          
          <div style="display: flex; align-items: center; justify-content: between; gap: 1rem; margin: 1rem 0;">
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
              <input type="checkbox" id="remember-me">
              Recordarme
            </label>
            <a href="#" id="forgot-password" style="color: var(--primary); text-decoration: none; font-size: 0.875rem; margin-left: auto;">
              ¿Olvidaste tu contraseña?
            </a>
          </div>
          
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;">
            <i data-lucide="log-in"></i>
            Iniciar Sesión
          </button>
          
          <div style="text-align: center; margin: 1rem 0;">
            <span style="color: var(--muted-foreground);">¿No tienes cuenta?</span>
            <a href="#" id="register-link" style="color: var(--primary); text-decoration: none; margin-left: 0.5rem;">
              Regístrate aquí
            </a>
          </div>
          
          <div style="position: relative; text-align: center; margin: 1.5rem 0;">
            <div style="position: absolute; top: 50%; left: 0; right: 0; height: 1px; background-color: var(--border);"></div>
            <span style="background-color: white; padding: 0 1rem; color: var(--muted-foreground); font-size: 0.875rem;">
              O continúa con
            </span>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <button type="button" id="google-login" class="btn btn-outline">
              <i data-lucide="chrome"></i>
              Google
            </button>
            <button type="button" id="facebook-login" class="btn btn-outline">
              <i data-lucide="facebook"></i>
              Facebook
            </button>
          </div>
        </form>
        
        <div style="display: flex; justify-content: center; margin-top: 2rem;">
          <button id="back-to-home" class="btn btn-outline">
            <i data-lucide="arrow-left"></i>
            Volver al Inicio
          </button>
        </div>
      </div>
    `;

    // Event listeners
    const loginForm = loginPage.querySelector('#login-form');
    const studentToggle = loginPage.querySelector('#login-student-toggle');
    const ownerToggle = loginPage.querySelector('#login-owner-toggle');
    const backToHome = loginPage.querySelector('#back-to-home');
    const forgotPassword = loginPage.querySelector('#forgot-password');
    const registerLink = loginPage.querySelector('#register-link');
    const googleLogin = loginPage.querySelector('#google-login');
    const facebookLogin = loginPage.querySelector('#facebook-login');

    studentToggle?.addEventListener('click', () => {
      appState.setState({ userType: 'student' });
    });

    ownerToggle?.addEventListener('click', () => {
      appState.setState({ userType: 'owner' });
    });

    backToHome?.addEventListener('click', () => {
      appState.setView('home');
    });

    forgotPassword?.addEventListener('click', (e) => {
      e.preventDefault();
      showNotification('Funcionalidad de recuperación de contraseña próximamente', 'info');
    });

    registerLink?.addEventListener('click', (e) => {
      e.preventDefault();
      showNotification('Funcionalidad de registro próximamente', 'info');
    });

    googleLogin?.addEventListener('click', () => {
      showNotification('Inicio de sesión con Google próximamente', 'info');
    });

    facebookLogin?.addEventListener('click', () => {
      showNotification('Inicio de sesión con Facebook próximamente', 'info');
    });

    loginForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = loginForm.querySelector('#email').value;
      const password = loginForm.querySelector('#password').value;
      
      if (!email || !password) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
      }
      
      if (!validateEmail(email)) {
        showNotification('Por favor ingresa un email válido', 'error');
        return;
      }
      
      // Simular autenticación
      setTimeout(() => {
        appState.login({ email, password });
        showNotification(`¡Bienvenido ${state.userType === 'student' ? 'Estudiante' : 'Propietario'}!`, 'success');
      }, 1000);
    });

    // Actualizar iconos con Lucide
    setTimeout(() => {
      if (window.lucide) {
        lucide.createIcons();
      }
    }, 100);
  }

  // Suscribirse a cambios de estado
  appState.subscribe((state) => {
    if (state.currentView === 'login') {
      render(state);
    }
  });

  // Render inicial
  render(appState.state);

  return loginPage;
}