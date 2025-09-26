// Página Add Room (standalone)
function createAddRoomPage() {
  const addRoomPage = createElement('div', '');
  
  addRoomPage.innerHTML = `
    <div style="min-height: 100vh; background-color: var(--background); padding: 2rem 1rem;">
      <div style="max-width: 800px; margin: 0 auto;">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 3rem;">
          <button id="back-to-home" class="btn btn-outline" style="margin-bottom: 2rem;">
            <i data-lucide="arrow-left"></i>
            Volver al Inicio
          </button>
          
          <div style="width: 4rem; height: 4rem; margin: 0 auto 1rem; background-color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
            <i data-lucide="plus-circle"></i>
          </div>
          
          <h1>Publica tu Habitación</h1>
          <p style="color: var(--muted-foreground); font-size: 1.125rem;">
            Completa la información para atraer a los mejores inquilinos
          </p>
        </div>

        <!-- Form -->
        <div class="card" style="padding: 2rem;">
          <form id="add-room-form">
            <!-- Basic Info -->
            <div style="margin-bottom: 2rem;">
              <h3 style="margin-bottom: 1rem; color: var(--primary);">
                <i data-lucide="info" style="width: 20px; height: 20px; vertical-align: middle; margin-right: 0.5rem;"></i>
                Información Básica
              </h3>
              
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                <div class="form-group">
                  <label for="room-title">Título de la habitación *</label>
                  <input type="text" id="room-title" class="input" placeholder="Ej: Habitación acogedora cerca del campus" required>
                  <small style="color: var(--muted-foreground);">Escribe un título atractivo que describa tu habitación</small>
                </div>
                
                <div class="form-group">
                  <label for="room-price">Precio mensual (COP) *</label>
                  <input type="number" id="room-price" class="input" placeholder="350000" min="0" required>
                  <small style="color: var(--muted-foreground);">Precio competitivo según la zona</small>
                </div>
              </div>
            </div>

            <!-- Location -->
            <div style="margin-bottom: 2rem;">
              <h3 style="margin-bottom: 1rem; color: var(--primary);">
                <i data-lucide="map-pin" style="width: 20px; height: 20px; vertical-align: middle; margin-right: 0.5rem;"></i>
                Ubicación
              </h3>
              
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
                <div class="form-group">
                  <label for="room-zone">Zona *</label>
                  <select id="room-zone" class="select" required>
                    <option value="">Selecciona una zona</option>
                    ${ZONES.map(zone => `<option value="${zone}">${zone}</option>`).join('')}
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="room-location">Ubicación específica *</label>
                  <input type="text" id="room-location" class="input" placeholder="Ej: Cerca al Campus Principal, Estación del Metro" required>
                </div>
              </div>
            </div>

            <!-- Room Details -->
            <div style="margin-bottom: 2rem;">
              <h3 style="margin-bottom: 1rem; color: var(--primary);">
                <i data-lucide="home" style="width: 20px; height: 20px; vertical-align: middle; margin-right: 0.5rem;"></i>
                Detalles de la Habitación
              </h3>
              
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
                <div class="form-group">
                  <label for="room-type">Tipo de habitación *</label>
                  <select id="room-type" class="select" required>
                    <option value="">Selecciona un tipo</option>
                    ${ROOM_TYPES.map(type => `<option value="${type.value}">${type.label}</option>`).join('')}
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="room-occupancy">Capacidad máxima *</label>
                  <select id="room-occupancy" class="select" required>
                    <option value="">Selecciona capacidad</option>
                    <option value="1">1 persona</option>
                    <option value="2">2 personas</option>
                    <option value="3">3 personas</option>
                    <option value="4">4 personas</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div style="margin-bottom: 2rem;">
              <h3 style="margin-bottom: 1rem; color: var(--primary);">
                <i data-lucide="file-text" style="width: 20px; height: 20px; vertical-align: middle; margin-right: 0.5rem;"></i>
                Descripción
              </h3>
              
              <div class="form-group">
                <label for="room-description">Descripción detallada *</label>
                <textarea id="room-description" class="input" rows="6" placeholder="Describe tu habitación, incluye detalles sobre:
• El ambiente y condiciones de la habitación
• Servicios incluidos (agua, luz, internet, etc.)
• Reglas de la casa y horarios
• Transporte público cercano
• Supermercados o servicios en la zona" style="height: auto; resize: vertical;" required></textarea>
                <small style="color: var(--muted-foreground);">Mínimo 100 caracteres para una descripción completa</small>
              </div>
            </div>

            <!-- Amenities -->
            <div style="margin-bottom: 2rem;">
              <h3 style="margin-bottom: 1rem; color: var(--primary);">
                <i data-lucide="check-square" style="width: 20px; height: 20px; vertical-align: middle; margin-right: 0.5rem;"></i>
                Servicios Incluidos
              </h3>
              
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; background-color: var(--muted); padding: 1.5rem; border-radius: var(--radius);">
                ${AMENITIES.map(amenity => `
                  <label style="display: flex; align-items: center; gap: 0.75rem; cursor: pointer; padding: 0.5rem; border-radius: var(--radius); transition: background-color 0.15s ease-in-out;">
                    <input type="checkbox" name="amenities" value="${amenity.id}" style="margin: 0;">
                    <i data-lucide="${amenity.icon}" style="width: 16px; height: 16px; color: var(--primary);"></i>
                    <span>${amenity.label}</span>
                  </label>
                `).join('')}
              </div>
              <small style="color: var(--muted-foreground); display: block; margin-top: 0.5rem;">
                Selecciona todos los servicios que incluye tu habitación
              </small>
            </div>

            <!-- Contact Info -->
            <div style="margin-bottom: 2rem;">
              <h3 style="margin-bottom: 1rem; color: var(--primary);">
                <i data-lucide="user" style="width: 20px; height: 20px; vertical-align: middle; margin-right: 0.5rem;"></i>
                Información de Contacto
              </h3>
              
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
                <div class="form-group">
                  <label for="owner-name">Nombre completo *</label>
                  <input type="text" id="owner-name" class="input" placeholder="Tu nombre completo" required>
                </div>
                
                <div class="form-group">
                  <label for="owner-email">Email *</label>
                  <input type="email" id="owner-email" class="input" placeholder="tu@email.com" required>
                  <small style="color: var(--muted-foreground);">Los estudiantes te contactarán por este email</small>
                </div>
                
                <div class="form-group">
                  <label for="owner-phone">Teléfono *</label>
                  <input type="tel" id="owner-phone" class="input" placeholder="+57 300 123 4567" required>
                  <small style="color: var(--muted-foreground);">Incluye código de país (+57)</small>
                </div>
              </div>
            </div>

            <!-- Terms -->
            <div style="margin-bottom: 2rem; padding: 1.5rem; background-color: var(--muted); border-radius: var(--radius);">
              <label style="display: flex; align-items: start; gap: 0.75rem; cursor: pointer;">
                <input type="checkbox" id="accept-terms" required style="margin-top: 0.25rem;">
                <div>
                  <strong>Acepto los términos y condiciones</strong>
                  <p style="margin: 0.5rem 0 0; color: var(--muted-foreground); font-size: 0.875rem;">
                    Al publicar mi habitación, confirmo que la información es veraz y autorizo a RoomFinder a verificar los datos proporcionados.
                    <a href="#" style="color: var(--primary);">Leer términos completos</a>
                  </p>
                </div>
              </label>
            </div>

            <!-- Actions -->
            <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
              <button type="button" id="save-draft" class="btn btn-outline">
                <i data-lucide="save"></i>
                Guardar Borrador
              </button>
              <button type="submit" class="btn btn-primary btn-lg">
                <i data-lucide="check"></i>
                Publicar Habitación
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  const addRoomForm = addRoomPage.querySelector('#add-room-form');
  const backBtn = addRoomPage.querySelector('#back-to-home');
  const saveDraftBtn = addRoomPage.querySelector('#save-draft');

  backBtn?.addEventListener('click', () => {
    appState.setView('home');
  });

  saveDraftBtn?.addEventListener('click', () => {
    showNotification('Borrador guardado correctamente', 'success');
  });

  addRoomForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(addRoomForm);
    const amenityCheckboxes = addRoomPage.querySelectorAll('input[name="amenities"]:checked');
    const selectedAmenities = Array.from(amenityCheckboxes).map(cb => cb.value);
    
    const roomData = {
      title: addRoomPage.querySelector('#room-title').value,
      price: parseInt(addRoomPage.querySelector('#room-price').value),
      zone: addRoomPage.querySelector('#room-zone').value,
      type: addRoomPage.querySelector('#room-type').value,
      location: addRoomPage.querySelector('#room-location').value,
      maxOccupancy: parseInt(addRoomPage.querySelector('#room-occupancy').value),
      description: addRoomPage.querySelector('#room-description').value,
      amenities: selectedAmenities,
      owner: {
        name: addRoomPage.querySelector('#owner-name').value,
        email: addRoomPage.querySelector('#owner-email').value,
        phone: addRoomPage.querySelector('#owner-phone').value
      }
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

    // Validar términos
    const acceptTerms = addRoomPage.querySelector('#accept-terms').checked;
    if (!acceptTerms) {
      showNotification('Debes aceptar los términos y condiciones', 'error');
      return;
    }

    // Validar descripción mínima
    if (roomData.description.length < 100) {
      showNotification('La descripción debe tener al menos 100 caracteres', 'error');
      return;
    }

    // Agregar habitación
    const newRoom = appState.addRoom(roomData);
    showNotification('¡Habitación publicada exitosamente!', 'success');
    
    // Limpiar formulario
    addRoomForm.reset();
    
    // Redirigir a búsqueda como estudiante para ver la habitación
    setTimeout(() => {
      appState.setState({ userType: 'student' });
      appState.setView('search');
    }, 2000);
  });

  // Checkbox hover effects
  const checkboxLabels = addRoomPage.querySelectorAll('input[name="amenities"]').forEach(checkbox => {
    const label = checkbox.closest('label');
    
    label.addEventListener('mouseenter', () => {
      label.style.backgroundColor = 'var(--accent)';
    });
    
    label.addEventListener('mouseleave', () => {
      label.style.backgroundColor = 'transparent';
    });
    
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        label.style.backgroundColor = 'var(--primary)';
        label.style.color = 'var(--primary-foreground)';
      } else {
        label.style.backgroundColor = 'transparent';
        label.style.color = 'var(--foreground)';
      }
    });
  });

  // Actualizar iconos con Lucide
  setTimeout(() => {
    if (window.lucide) {
      lucide.createIcons();
    }
  }, 100);

  return addRoomPage;
}