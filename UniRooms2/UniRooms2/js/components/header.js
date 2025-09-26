// Componente Header
function createHeader() {
  const header = createElement('header', 'header');
  
  function render(state) {
    header.innerHTML = `
      <div class="header-content">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <button id="home-link" class="header-title" style="background: none; border: none; color: inherit; cursor: pointer;">
            🏠 UniRooms
          </button>
        </div>
        
        <div class="header-actions">
          <div class="user-type-toggle">
            <button id="student-toggle" class="user-type-btn ${state.userType === 'student' ? 'active' : ''}">
              Estudiante
            </button>
            <button id="owner-toggle" class="user-type-btn ${state.userType === 'owner' ? 'active' : ''}">
              Propietario
            </button>
          </div>
          
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            ${state.isLoggedIn ? `
              <span style="color: rgba(255, 255, 255, 0.9);">
                ¡Hola, ${state.userType === 'student' ? 'Estudiante' : 'Propietario'}!
              </span>
              <button id="logout-btn" class="btn btn-outline" style="color: white; border-color: rgba(255, 255, 255, 0.3);">
                Cerrar Sesión
              </button>
            ` : `
              <button id="login-btn" class="btn btn-outline" style="color: white; border-color: rgba(255, 255, 255, 0.3);">
                Iniciar Sesión
              </button>
            `}
          </div>
        </div>
      </div>
    `;

    // Event listeners
    const homeLink = header.querySelector('#home-link');
    const studentToggle = header.querySelector('#student-toggle');
    const ownerToggle = header.querySelector('#owner-toggle');
    const loginBtn = header.querySelector('#login-btn');
    const logoutBtn = header.querySelector('#logout-btn');

    homeLink?.addEventListener('click', () => {
      appState.setView('home');
    });

    studentToggle?.addEventListener('click', () => {
      appState.setState({ userType: 'student' });
    });

    ownerToggle?.addEventListener('click', () => {
      appState.setState({ userType: 'owner' });
    });

    loginBtn?.addEventListener('click', () => {
      appState.setView('login');
    });

    logoutBtn?.addEventListener('click', () => {
      appState.logout();
    });
  }

  // Suscribirse a cambios de estado
  appState.subscribe((state) => {
    render(state);
  });

  // Render inicial
  render(appState.state);

  return header;
}