// Página Room Detail
function createRoomDetailPage() {
  const roomDetailPage = createElement('div', '');
  
  function render(state) {
    const room = state.selectedRoom;
    
    if (!room) {
      roomDetailPage.innerHTML = `
        <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background-color: var(--background);">
          <div style="text-align: center;">
            <i data-lucide="home" style="width: 4rem; height: 4rem; margin: 0 auto 1rem; color: var(--muted-foreground);"></i>
            <h2>Habitación no encontrada</h2>
            <p style="color: var(--muted-foreground); margin-bottom: 2rem;">
              La habitación que buscas no está disponible o ha sido eliminada.
            </p>
            <button id="back-to-search" class="btn btn-primary">
              <i data-lucide="arrow-left"></i>
              Volver a la Búsqueda
            </button>
          </div>
        </div>
      `;
      
      const backBtn = roomDetailPage.querySelector('#back-to-search');
      backBtn?.addEventListener('click', () => {
        appState.setView('search');
      });
      
      return;
    }

    roomDetailPage.innerHTML = `
      <div style="min-height: 100vh; background-color: var(--background);">
        <!-- Header with back button -->
        <div style="background-color: white; border-bottom: 1px solid var(--border); padding: 1rem 0;">
          <div style="max-width: 1200px; margin: 0 auto; padding: 0 1rem; display: flex; align-items: center; gap: 1rem;">
            <button id="back-to-search" class="btn btn-outline">
              <i data-lucide="arrow-left"></i>
              Volver
            </button>
            <div>
              <h1 style="margin: 0; font-size: 1.5rem;">${room.title}</h1>
              <p style="margin: 0; color: var(--muted-foreground); display: flex; align-items: center; gap: 0.25rem;">
                <i data-lucide="map-pin" style="width: 16px; height: 16px;"></i>
                ${room.location}, ${room.zone}
              </p>
            </div>
          </div>
        </div>

        <!-- Main content -->
        <div class="room-detail-content">
          <!-- Image gallery -->
          <div class="room-detail-header">
            <img src="${room.images[0]}" alt="${room.title}" class="room-detail-image">
            ${room.images.length > 1 ? `
              <div style="position: absolute; bottom: 1rem; right: 1rem;">
                <button class="btn btn-secondary">
                  <i data-lucide="image"></i>
                  Ver todas las fotos (${room.images.length})
                </button>
              </div>
            ` : ''}
          </div>

          <!-- Content grid -->
          <div class="room-detail-grid">
            <!-- Main info -->
            <div>
              <div class="room-info-section">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
                  <div>
                    <h2 style="margin: 0 0 0.5rem;">${room.title}</h2>
                    <p style="color: var(--muted-foreground); margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                      <i data-lucide="home" style="width: 16px; height: 16px;"></i>
                      ${getRoomTypeLabel(room.type)} • 
                      <i data-lucide="users" style="width: 16px; height: 16px;"></i>
                      Hasta ${room.maxOccupancy} ${room.maxOccupancy === 1 ? 'persona' : 'personas'}
                    </p>
                  </div>
                  <div style="text-align: right;">
                    <div style="font-size: 2rem; font-weight: bold; color: var(--primary);">
                      ${formatPrice(room.price)}
                    </div>
                    <div style="color: var(--muted-foreground);">por mes</div>
                  </div>
                </div>

                <div style="margin-bottom: 2rem;">
                  <h3>Descripción</h3>
                  <p style="color: var(--foreground); line-height: 1.6;">
                    ${room.description}
                  </p>
                </div>

                <div style="margin-bottom: 2rem;">
                  <h3>Servicios incluidos</h3>
                  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem;">
                    ${room.amenities.map(amenity => `
                      <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 2rem; height: 2rem; background-color: var(--secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                          <i data-lucide="${getAmenityIcon(amenity)}" style="width: 16px; height: 16px;"></i>
                        </div>
                        <span>${getAmenityLabel(amenity)}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div>
                  <h3>Ubicación</h3>
                  <div style="background-color: var(--muted); padding: 1.5rem; border-radius: var(--radius); margin-top: 1rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                      <i data-lucide="map-pin" style="width: 20px; height: 20px; color: var(--primary);"></i>
                      <strong>${room.location}</strong>
                    </div>
                    <p style="color: var(--muted-foreground); margin: 0;">
                      Zona: ${room.zone}
                    </p>
                    <div style="margin-top: 1rem;">
                      <button class="btn btn-outline">
                        <i data-lucide="map"></i>
                        Ver en el mapa
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Sidebar -->
            <div class="room-sidebar">
              <!-- Booking card -->
              <div class="booking-card">
                <h3 style="margin: 0 0 1rem;">Reservar ahora</h3>
                
                <div style="margin-bottom: 1rem;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span>Precio por mes:</span>
                    <strong>${formatPrice(room.price)}</strong>
                  </div>
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span>Depósito de seguridad:</span>
                    <span>${formatPrice(room.price)}</span>
                  </div>
                  <hr style="border: none; border-top: 1px solid var(--border); margin: 1rem 0;">
                  <div style="display: flex; justify-content: space-between; align-items: center; font-weight: bold;">
                    <span>Total inicial:</span>
                    <span>${formatPrice(room.price * 2)}</span>
                  </div>
                </div>

                ${room.available ? `
                  <button id="reserve-room" class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;">
                    <i data-lucide="calendar-check"></i>
                    Reservar habitación
                  </button>
                ` : `
                  <button class="btn btn-outline" disabled style="width: 100%; margin-bottom: 1rem;">
                    <i data-lucide="x-circle"></i>
                    No disponible
                  </button>
                `}

                <button id="contact-owner" class="btn btn-outline" style="width: 100%;">
                  <i data-lucide="message-circle"></i>
                  Contactar propietario
                </button>
                
                <p style="font-size: 0.875rem; color: var(--muted-foreground); text-align: center; margin-top: 1rem;">
                  No se realizará ningún cargo hasta confirmar la reserva
                </p>
              </div>

              <!-- Owner card -->
              <div class="owner-card">
                <h3 style="margin: 0 0 1rem;">Propietario</h3>
                
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                  <div style="width: 3rem; height: 3rem; background-color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                    ${room.owner.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style="font-weight: 600;">${room.owner.name}</div>
                    <div style="color: var(--muted-foreground); font-size: 0.875rem;">Propietario verificado</div>
                  </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                  <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <i data-lucide="mail" style="width: 16px; height: 16px; color: var(--muted-foreground);"></i>
                    <span style="font-size: 0.875rem;">${room.owner.email}</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <i data-lucide="phone" style="width: 16px; height: 16px; color: var(--muted-foreground);"></i>
                    <span style="font-size: 0.875rem;">${room.owner.phone}</span>
                  </div>
                </div>

                <div style="margin-top: 1rem;">
                  <button id="show-owner-profile" class="btn btn-outline" style="width: 100%;">
                    <i data-lucide="user"></i>
                    Ver perfil completo
                  </button>
                </div>
              </div>

              <!-- Actions card -->
              <div class="card" style="padding: 1rem;">
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                  <button id="save-favorite" class="btn btn-outline" style="width: 100%;">
                    <i data-lucide="heart"></i>
                    Guardar en favoritos
                  </button>
                  <button id="share-room" class="btn btn-outline" style="width: 100%;">
                    <i data-lucide="share-2"></i>
                    Compartir habitación
                  </button>
                  <button id="report-room" class="btn btn-outline" style="width: 100%;">
                    <i data-lucide="flag"></i>
                    Reportar problema
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Event listeners
    const backBtn = roomDetailPage.querySelector('#back-to-search');
    const reserveBtn = roomDetailPage.querySelector('#reserve-room');
    const contactBtn = roomDetailPage.querySelector('#contact-owner');
    const showProfileBtn = roomDetailPage.querySelector('#show-owner-profile');
    const saveFavoriteBtn = roomDetailPage.querySelector('#save-favorite');
    const shareBtn = roomDetailPage.querySelector('#share-room');
    const reportBtn = roomDetailPage.querySelector('#report-room');

    backBtn?.addEventListener('click', () => {
      appState.setView('search');
    });

    reserveBtn?.addEventListener('click', () => {
      showNotification('Funcionalidad de reserva próximamente', 'info');
    });

    contactBtn?.addEventListener('click', () => {
      appState.toggleChat();
      appState.addChatMessage(`Hola ${room.owner.name}, estoy interesado en tu habitación "${room.title}". ¿Podríamos coordinar una visita?`);
      showNotification('Chat abierto con el propietario', 'success');
    });

    showProfileBtn?.addEventListener('click', () => {
      showNotification('Perfil del propietario próximamente', 'info');
    });

    saveFavoriteBtn?.addEventListener('click', () => {
      showNotification('Habitación guardada en favoritos', 'success');
    });

    shareBtn?.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({
          title: room.title,
          text: `Mira esta habitación en ${room.zone}`,
          url: window.location.href
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        showNotification('Enlace copiado al portapapeles', 'success');
      }
    });

    reportBtn?.addEventListener('click', () => {
      showNotification('Funcionalidad de reportes próximamente', 'info');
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
    if (state.currentView === 'room-detail') {
      render(state);
    }
  });

  // Render inicial
  render(appState.state);

  return roomDetailPage;
}