// Aplicación principal
class RoomFinderApp {
  constructor() {
    this.appContainer = document.getElementById('app');
    this.currentPageComponent = null;
    this.components = {
      header: null,
      navigation: null,
      footer: null,
      chat: null
    };
    
    this.init();
  }

  init() {
    // Crear componentes base
    this.components.header = createHeader();
    this.components.navigation = createNavigation();
    this.components.footer = createFooter();
    this.components.chat = createChatWindow();

    // Suscribirse a cambios de estado
    appState.subscribe((state) => {
      this.render(state);
    });

    // Render inicial
    this.render(appState.state);

    // Inicializar iconos Lucide
    this.initLucideIcons();
  }

  render(state) {
    // Limpiar contenedor
    clearElement(this.appContainer);

    // Vistas que no necesitan header/navigation/footer
    if (state.currentView === 'login' || state.currentView === 'room-detail') {
      this.renderPageOnly(state);
      return;
    }

    // Layout completo
    this.appContainer.className = 'min-h-screen bg-gray-50 flex flex-col';
    
    // Header
    this.appContainer.appendChild(this.components.header);
    
    // Navigation (solo si no es home)
    if (state.currentView !== 'home') {
      this.appContainer.appendChild(this.components.navigation);
    }
    
    // Main content
    const main = createElement('main', 'flex-1');
    
    if (state.currentView === 'home') {
      const homePage = createHomePage();
      main.appendChild(homePage);
    } else {
      const container = createElement('div', 'container mx-auto px-4 py-8');
      const pageContent = this.renderPageContent(state);
      container.appendChild(pageContent);
      main.appendChild(container);
    }
    
    this.appContainer.appendChild(main);
    
    // Footer
    this.appContainer.appendChild(this.components.footer);
    
    // Chat (siempre presente)
    this.appContainer.appendChild(this.components.chat);

    // Actualizar iconos después del render
    this.updateLucideIcons();
  }

  renderPageOnly(state) {
    this.appContainer.className = '';
    const pageContent = this.renderPageContent(state);
    this.appContainer.appendChild(pageContent);
    
    // Chat para páginas standalone
    if (state.currentView !== 'login') {
      this.appContainer.appendChild(this.components.chat);
    }

    this.updateLucideIcons();
  }

  renderPageContent(state) {
    // Destruir componente anterior si existe
    if (this.currentPageComponent) {
      this.currentPageComponent = null;
    }

    switch (state.currentView) {
      case 'home':
        this.currentPageComponent = createHomePage();
        break;
      case 'search':
        this.currentPageComponent = createSearchPage();
        break;
      case 'room-detail':
        this.currentPageComponent = createRoomDetailPage();
        break;
      case 'add-room':
        this.currentPageComponent = createAddRoomPage();
        break;
      case 'login':
        this.currentPageComponent = createLoginPage();
        break;
      default:
        this.currentPageComponent = createHomePage();
    }

    return this.currentPageComponent;
  }

  initLucideIcons() {
    // Verificar que Lucide esté disponible
    if (typeof lucide !== 'undefined') {
      console.log('Lucide icons initialized');
    } else {
      console.warn('Lucide icons not loaded');
    }
  }

  updateLucideIcons() {
    // Actualizar iconos Lucide después del render
    setTimeout(() => {
      if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
      }
    }, 100);
  }
}

// Event listeners globales
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar aplicación
  const app = new RoomFinderApp();
  
  // Manejar navegación del navegador
  window.addEventListener('popstate', (event) => {
    const path = window.location.pathname;
    if (path === '/' || path === '') {
      appState.setView('home');
    } else if (path === '/search') {
      appState.setView('search');
    } else if (path === '/login') {
      appState.setView('login');
    }
  });

  // Manejar errores globales
  window.addEventListener('error', (event) => {
    console.error('Error global:', event.error);
    showNotification('Ha ocurrido un error inesperado', 'error');
  });

  // Manejar errores de promesas
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Promise rejection:', event.reason);
    showNotification('Ha ocurrido un error inesperado', 'error');
  });

  // Mostrar notificación de bienvenida
  setTimeout(() => {
    showNotification('¡Bienvenido a UniRooms! Encuentra tu hogar universitario ideal.', 'info');
  }, 2000);
});

// Funciones de utilidad global
window.roomFinderUtils = {
  // Navegar a una vista específica
  navigateTo: (view, data = {}) => {
    appState.setView(view, data);
  },
  
  // Obtener estado actual
  getCurrentState: () => {
    return appState.state;
  },
  
  // Agregar habitación programáticamente
  addRoom: (roomData) => {
    return appState.addRoom(roomData);
  },
  
  // Filtrar habitaciones
  filterRooms: (filters) => {
    appState.setFilters(filters);
  },
  
  // Mostrar notificación
  showNotification: (message, type = 'info') => {
    showNotification(message, type);
  },
  
  // Resetear aplicación
  reset: () => {
    if (confirm('¿Estás seguro de que quieres resetear la aplicación? Se perderán todos los datos.')) {
      appState.reset();
      showNotification('Aplicación reseteada correctamente', 'success');
    }
  }
};

// Exposer estado global para debugging
if (typeof window !== 'undefined') {
  window.appState = appState;
  window.roomFinderConstants = {
    ZONES,
    ROOM_TYPES,
    AMENITIES,
    FEATURES
  };
}

console.log('UniRooms App initialized successfully! 🏠');
console.log('Available utils:', Object.keys(window.roomFinderUtils));
console.log('Current state:', appState.state);