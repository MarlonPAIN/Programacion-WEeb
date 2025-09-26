// Componente Room Card
function createRoomCard(room) {
  const card = createElement('div', 'room-card');
  
  card.innerHTML = `
    <img src="${room.images[0]}" alt="${room.title}" class="room-image" loading="lazy">
    
    <div class="room-info">
      <h3 class="room-title">${room.title}</h3>
      
      <div class="room-location">
        <i data-lucide="map-pin"></i>
        <span>${room.location} - ${room.zone}</span>
      </div>
      
      <div class="room-price">
        ${formatPrice(room.price)}/mes
      </div>
      
      <div class="room-amenities">
        ${room.amenities.slice(0, 3).map(amenity => `
          <div class="badge badge-secondary" style="display: flex; align-items: center; gap: 0.25rem;">
            <i data-lucide="${getAmenityIcon(amenity)}" style="width: 12px; height: 12px;"></i>
            ${getAmenityLabel(amenity)}
          </div>
        `).join('')}
        ${room.amenities.length > 3 ? `
          <div class="badge badge-outline">
            +${room.amenities.length - 3} más
          </div>
        ` : ''}
      </div>
      
      <div class="room-actions">
        <button class="btn btn-outline btn-view-details" data-room-id="${room.id}">
          Ver Detalles
        </button>
        <button class="btn btn-primary btn-contact" data-room-id="${room.id}">
          <i data-lucide="message-circle"></i>
          Contactar
        </button>
      </div>
      
      <div style="display: flex; justify-content: between; align-items: center; margin-top: 0.5rem; font-size: 0.875rem; color: var(--muted-foreground);">
        <span>
          <i data-lucide="users" style="width: 14px; height: 14px;"></i>
          Hasta ${room.maxOccupancy} ${room.maxOccupancy === 1 ? 'persona' : 'personas'}
        </span>
        <span style="margin-left: auto;">
          <i data-lucide="home" style="width: 14px; height: 14px;"></i>
          ${getRoomTypeLabel(room.type)}
        </span>
      </div>
      
      ${!room.available ? `
        <div class="badge badge-outline" style="margin-top: 0.5rem; background-color: #fee2e2; color: #dc2626; border-color: #fecaca;">
          No Disponible
        </div>
      ` : ''}
    </div>
  `;

  // Event listeners
  const viewDetailsBtn = card.querySelector('.btn-view-details');
  const contactBtn = card.querySelector('.btn-contact');

  viewDetailsBtn.addEventListener('click', () => {
    appState.setView('room-detail', { selectedRoom: room });
  });

  contactBtn.addEventListener('click', () => {
    appState.toggleChat();
    appState.addChatMessage(`Hola, estoy interesado en la habitación "${room.title}". ¿Podrías darme más información?`);
    showNotification('Chat abierto. ¡Escribe tu consulta!', 'info');
  });

  // Actualizar iconos con Lucide
  setTimeout(() => {
    if (window.lucide) {
      lucide.createIcons();
    }
  }, 100);

  return card;
}