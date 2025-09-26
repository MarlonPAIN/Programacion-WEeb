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
        
        <div id="add-room-form-container"></div>
      </div>
    `;

    // Event listeners
    const tabStudent = searchPage.querySelector('#tab-student');
    const tabOwner = searchPage.querySelector('#tab-owner');
    const studentContent = searchPage.querySelector('#student-content');
    const ownerContent = searchPage.querySelector('#owner-content');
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

    // Renderizar formulario si es propietario y está en modo agregar
    if (state.userType === 'owner') {
      const addRoomFormContainer = searchPage.querySelector('#add-room-form-container');
      const addRoomForm = createAddRoomForm();
      addRoomFormContainer.appendChild(addRoomForm);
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

// Componente Add Room Form (para propietarios)
function createAddRoomForm() {
  const form = createElement('div', 'card', '');
  form.style.margin = '2rem auto';
  form.style.maxWidth = '800px';
  form.style.padding = '2rem';
  
  form.innerHTML = `
    <div style="text-align: center; margin-bottom: 2rem;">
      <h2>Agregar Nueva Habitación</h2>
      <p style="color: var(--muted-foreground);">
        Completa la información de tu habitación para atraer a los mejores inquilinos
      </p>
    </div>
    
    <form id="add-room-form">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
        <div class="form-group">
          <label for="room-title">Título de la habitación *</label>
          <input type="text" id="room-title" class="input" placeholder="Ej: Habitación acogedora cerca del campus" required>
        </div>
        
        <div class="form-group">
          <label for="room-price">Precio mensual (COP) *</label>
          <input type="number" id="room-price" class="input" placeholder="350000" min="0" required>
        </div>
        
        <div class="form-group">
          <label for="room-zone">Zona *</label>
          <select id="room-zone" class="select" required>
            <option value="">Selecciona una zona</option>
            ${ZONES.map(zone => `<option value="${zone}">${zone}</option>`).join('')}
          </select>
        </div>
        
        <div class="form-group">
          <label for="room-type">Tipo de habitación *</label>
          <select id="room-type" class="select" required>
            <option value="">Selecciona un tipo</option>
            ${ROOM_TYPES.map(type => `<option value="${type.value}">${type.label}</option>`).join('')}
          </select>
        </div>
        
        <div class="form-group">
          <label for="room-location">Ubicación específica *</label>
          <input type="text" id="room-location" class="input" placeholder="Ej: Cerca al Campus Principal" required>
        </div>
        
        <div class="form-group">
          <label for="room-occupancy">Capacidad máxima *</label>
          <input type="number" id="room-occupancy" class="input" placeholder="1" min="1" max="4" required>
        </div>
      </div>
      
      <div class="form-group" style="margin-top: 1rem;">
        <label for="room-description">Descripción *</label>
        <textarea id="room-description" class="input" rows="4" placeholder="Describe tu habitación, incluye detalles sobre el ambiente, servicios incluidos, reglas de la casa, etc." style="height: auto; resize: vertical;" required></textarea>
      </div>
      
      <div class="form-group" style="margin-top: 1rem;">
        <label>Servicios incluidos</label>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.5rem; margin-top: 0.5rem;">
          ${AMENITIES.map(amenity => `
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
              <input type="checkbox" name="amenities" value="${amenity.id}" style="margin: 0;">
              <i data-lucide="${amenity.icon}" style="width: 16px; height: 16px;"></i>
              ${amenity.label}
            </label>
          `).join('')}
        </div>
      </div>
      
      <div style="margin-top: 1rem;">
        <h4>Información de contacto</h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-top: 1rem;">
          <div class="form-group">
            <label for="owner-name">Nombre completo *</label>
            <input type="text" id="owner-name" class="input" placeholder="Tu nombre completo" required>
          </div>
          
          <div class="form-group">
            <label for="owner-email">Email *</label>
            <input type="email" id="owner-email" class="input" placeholder="tu@email.com" required>
          </div>
          
          <div class="form-group">
            <label for="owner-phone">Teléfono *</label>
            <input type="tel" id="owner-phone" class="input" placeholder="+57 300 123 4567" required>
          </div>
        </div>
      </div>
      
      <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 2rem;">
        <button type="button" id="cancel-add-room" class="btn btn-outline">
          Cancelar
        </button>
        <button type="submit" class="btn btn-primary">
          <i data-lucide="plus-circle"></i>
          Publicar Habitación
        </button>
      </div>
    </form>
  `;

  // Event listeners
  const addRoomForm = form.querySelector('#add-room-form');
  const cancelBtn = form.querySelector('#cancel-add-room');

  cancelBtn?.addEventListener('click', () => {
    form.style.display = 'none';
  });

  addRoomForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(addRoomForm);
    const amenityCheckboxes = form.querySelectorAll('input[name="amenities"]:checked');
    const selectedAmenities = Array.from(amenityCheckboxes).map(cb => cb.value);
    
    const roomData = {
      title: formData.get('room-title') || form.querySelector('#room-title').value,
      price: parseInt(form.querySelector('#room-price').value),
      zone: form.querySelector('#room-zone').value,
      type: form.querySelector('#room-type').value,
      location: form.querySelector('#room-location').value,
      maxOccupancy: parseInt(form.querySelector('#room-occupancy').value),
      description: form.querySelector('#room-description').value,
      amenities: selectedAmenities,
      owner: {
        name: form.querySelector('#owner-name').value,
        email: form.querySelector('#owner-email').value,
        phone: form.querySelector('#owner-phone').value
      },
      images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80']
    };

    // Validar datos
    const requiredFields = ['title', 'price', 'zone', 'type', 'location', 'maxOccupancy', 'description'];
    const errors = validateForm(roomData, requiredFields);
    
    const requiredOwnerFields = ['name', 'email', 'phone'];
    const ownerErrors = validateForm(roomData.owner, requiredOwnerFields);
    
    if (Object.keys(errors).length > 0 || Object.keys(ownerErrors).length > 0) {
      showNotification('Por favor completa todos los campos requeridos correctamente', 'error');
      return;
    }

    // Agregar habitación
    const newRoom = appState.addRoom(roomData);
    showNotification('¡Habitación publicada exitosamente!', 'success');
    
    // Limpiar formulario
    addRoomForm.reset();
    form.style.display = 'none';
    
    // Cambiar a vista de estudiante para ver la habitación
    appState.setState({ userType: 'student' });
  });

  // Actualizar iconos con Lucide
  setTimeout(() => {
    if (window.lucide) {
      lucide.createIcons();
    }
  }, 100);

  return form;
}