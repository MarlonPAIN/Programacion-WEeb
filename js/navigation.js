// Componente Navigation
function createNavigation() {
  const nav = createElement('nav', 'navigation');
  
  function render(state) {
    // Solo mostrar navegación si no estamos en home
    if (state.currentView === 'home') {
      nav.style.display = 'none';
      return;
    }
    
    nav.style.display = 'block';
    nav.innerHTML = `
      <div class="navigation-content">
        <a href="#" id="nav-home" class="nav-link ${state.currentView === 'home' ? 'active' : ''}">
          <i data-lucide="home"></i>
          Inicio
        </a>
        <a href="#" id="nav-search" class="nav-link ${state.currentView === 'search' ? 'active' : ''}">
          <i data-lucide="search"></i>
          Buscar Habitaciones
        </a>
        ${state.userType === 'owner' ? `
          <a href="#" id="nav-add-room" class="nav-link ${state.currentView === 'add-room' ? 'active' : ''}">
            <i data-lucide="plus-circle"></i>
            Publicar Habitación
          </a>
        ` : ''}
        <a href="#" id="nav-favorites" class="nav-link">
          <i data-lucide="heart"></i>
          Favoritos
        </a>
        <a href="#" id="nav-messages" class="nav-link">
          <i data-lucide="message-circle"></i>
          Mensajes
        </a>
      </div>
    `;

    // Event listeners
    const navHome = nav.querySelector('#nav-home');
    const navSearch = nav.querySelector('#nav-search');
    const navAddRoom = nav.querySelector('#nav-add-room');
    const navFavorites = nav.querySelector('#nav-favorites');
    const navMessages = nav.querySelector('#nav-messages');

    navHome?.addEventListener('click', (e) => {
      e.preventDefault();
      appState.setView('home');
    });

    navSearch?.addEventListener('click', (e) => {
      e.preventDefault();
      appState.setView('search');
    });

    navAddRoom?.addEventListener('click', (e) => {
      e.preventDefault();
      appState.setView('add-room');
    });

    navFavorites?.addEventListener('click', (e) => {
      e.preventDefault();
      showNotification('Funcionalidad de favoritos próximamente', 'info');
    });

    navMessages?.addEventListener('click', (e) => {
      e.preventDefault();
      appState.toggleChat();
    });

    // Actualizar iconos con Lucide
    if (window.lucide) {
      lucide.createIcons();
    }
  }

  // Suscribirse a cambios de estado
  appState.subscribe((state) => {
    render(state);
  });

  // Render inicial
  render(appState.state);

  return nav;
}