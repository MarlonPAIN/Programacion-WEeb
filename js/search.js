// Página Search
function createSearchPage() {
  const searchPage = createElement('div', '');
  
  function render(state) {
    const filteredRooms = appState.getFilteredRooms();
    
    searchPage.innerHTML = `
      <div class="search-header">
        <h1>Encuentra tu Habitación Ideal</h1>
        <p style="color: var(--muted-foreground);">
          Explora ${filteredRooms.length} habitaciones disponibles en las mejores zonas universitarias
        </p>
      </div>
      
      <!-- Tabs para Student/Owner -->
      <div style="display: flex; justify-content: center; margin-bottom: 2rem;">
        <div class="tabs-list">
          <button id="tab-student" class="tabs-trigger ${state.userType === 'student' ? 'active' : ''}" data-state="${state.userType === 'student' ? 'active' : ''}">
            <i data-lucide="graduation-cap"></i>
            Para Estudiantes
          </button>
          <button id="tab-owner" class="tabs-trigger ${state.userType === 'owner' ? 'active' : ''}" data-state="${state.userType === 'owner' ? 'active' : ''}">
            <i data-lucide="home"></i>
            Para Propietarios
          </button>
        </div>
      </div>
      
      <!-- Student Tab Content -->
      <div id="student-content" class="tabs-content ${state.userType !== 'student' ? 'hidden' : ''}">
        <div id="search-filters-container"></div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 2rem 0 1rem;">
          <h2>Habitaciones Disponibles (${filteredRooms.length})</h2>
          <div style="display: flex; gap: 0.5rem;">
            <button id="view-grid" class="btn btn-outline btn-sm">
              <i data-lucide="grid-3x3"></i>
              Cuadrícula
            </button>
            <button id="view-list" class="btn btn-outline btn-sm">
              <i data-lucide="list"></i>
              Lista
            </button>
          </div>
        </div>
        
        <div id="rooms-container" class="rooms-grid">
          ${filteredRooms.length > 0 ? 
            filteredRooms.map(room => `<div id="room-${room.id}"></div>`).join('') :
            `<div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--muted-foreground);">
              <i data-lucide="search-x" style="width: 4rem; height: 4rem; margin: 0 auto 1rem; display: block;"></i>
              <h3>No se encontraron habitaciones</h3>
              <p>Intenta ajustar tus filtros de búsqueda para encontrar más opciones.</p>
              <button id="clear-all-filters" class="btn btn-primary" style="margin-top: 1rem;">
                Limpiar todos los filtros
              </button>
            </div>`
          }
        </div>
      </div>
      
      <!-- Owner Tab Content -->
      <div id="owner-content" class="tabs-content ${state.userType !== 'owner' ? 'hidden' : ''}">
        <div style="text-align: center; padding: 3rem 1rem;">
          <div style="max-width: 600px; margin: 0 auto;">
            <div style="width: 4rem; height: 4rem; margin: 0 auto 2rem; background-color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
              <i data-lucide="home"></i>
            </div>
            <h2>Publica tu Habitación</h2>
            <p style="color: var(--muted-foreground); margin-bottom: 2rem;">
              Conecta con estudiantes que buscan alojamiento y genera ingresos extra con tu propiedad
            </p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
              <div class="card" style="padding: 1.5rem; text-align: center;">
                <div style="width: 2.5rem; height: 2.5rem; margin: 0 auto 1rem; background-color: var(--secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                  <i data-lucide="upload"></i>
                </div>
                <h4>Publicación Fácil</h4>
                <p style="color: var(--muted-foreground); font-size: 0.875rem;">
                  Sube fotos y describe tu habitación en minutos
                </p>
              </div>
              
              <div class="card" style="padding: 1.5rem; text-align: center;">
                <div style="width: 2.5rem; height: 2.5rem; margin: 0 auto 1rem; background-color: var(--secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                  <i data-lucide="users"></i>
                </div>
                <h4>Estudiantes Verificados</h4>
                <p style="color: var(--muted-foreground); font-size: 0.875rem;">
                  Conecta con estudiantes responsables y verificados
                </p>
              </div>
              
              <div class="card" style="padding: 1.5rem; text-align: center;">
                <div style="width: 2.5rem; height: 2.5rem; margin: 0 auto 1rem; background-color: var(--secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                  <i data-lucide="shield-check"></i>
                </div>
                <h4>Proceso Seguro</h4>
                <p style="color: var(--muted-foreground); font-size: 0.875rem;">
                  Plataforma segura con soporte 24/7
                </p>
              </div>
            </div>
            
            <button id="btn-add-room" class="btn btn-primary btn-lg">
              <i data-lucide="plus-circle"></i>
              Publicar mi Habitación
            </button>
          </div>
        </div>
      </div>
    `;

    // Event listeners
    const tabStudent = searchPage.querySelector('#tab-student');
    const tabOwner = searchPage.querySelector('#tab-owner');
    const btnAddRoom = searchPage.querySelector('#btn-add-room');
    const clearAllFilters = searchPage.querySelector('#clear-all-filters');
    const viewGrid = searchPage.querySelector('#view-grid');
    const viewList = searchPage.querySelector('#view-list');

    tabStudent?.addEventListener('click', () => {
      appState.setState({ userType: 'student' });
    });

    tabOwner?.addEventListener('click', () => {
      appState.setState({ userType: 'owner' });
    });

    btnAddRoom?.addEventListener('click', () => {
      appState.setView('add-room');
    });

    clearAllFilters?.addEventListener('click', () => {
      appState.setFilters({
        search: '',
        zone: 'all',
        type: 'all',
        priceRange: [0, 1000],
        availableOnly: false,
        sortBy: 'relevance'
      });
    });

    viewGrid?.addEventListener('click', () => {
      const roomsContainer = searchPage.querySelector('#rooms-container');
      roomsContainer.className = 'rooms-grid';
    });

    viewList?.addEventListener('click', () => {
      const roomsContainer = searchPage.querySelector('#rooms-container');
      roomsContainer.className = 'rooms-grid';
      roomsContainer.style.gridTemplateColumns = '1fr';
    });

    // Renderizar filtros si es estudiante
    if (state.userType === 'student') {
      const filtersContainer = searchPage.querySelector('#search-filters-container');
      const searchFilters = createSearchFilters();
      filtersContainer.appendChild(searchFilters);

      // Renderizar cards de habitaciones
      filteredRooms.forEach(room => {
        const roomContainer = searchPage.querySelector(`#room-${room.id}`);
        if (roomContainer) {
          const roomCard = createRoomCard(room);
          roomContainer.appendChild(roomCard);
        }
      });
    }

    // Actualizar iconos con Lucide
    setTimeout(() => {
      if (window.lucide) {
        lucide.createIcons();
      }
    }, 100);
  }

  // Suscribirse a cambios de estado
  appState.subscribe((state) => {
    if (state.currentView === 'search') {
      render(state);
    }
  });

  // Render inicial
  render(appState.state);

  return searchPage;
}