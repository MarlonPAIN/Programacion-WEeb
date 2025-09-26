// Funciones auxiliares
function createElement(tag, className = '', innerHTML = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (innerHTML) element.innerHTML = innerHTML;
  return element;
}

function createIcon(iconName, className = '') {
  const iconElement = createElement('i', `lucide-icon ${className}`);
  iconElement.setAttribute('data-lucide', iconName);
  return iconElement;
}

function formatPrice(price) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(price);
}

function getAmenityLabel(amenityId) {
  const amenity = AMENITIES.find(a => a.id === amenityId);
  return amenity ? amenity.label : amenityId;
}

function getAmenityIcon(amenityId) {
  const amenity = AMENITIES.find(a => a.id === amenityId);
  return amenity ? amenity.icon : 'check';
}

function getRoomTypeLabel(type) {
  const roomType = ROOM_TYPES.find(rt => rt.value === type);
  return roomType ? roomType.label : type;
}

function showElement(element) {
  element.classList.remove('hidden');
}

function hideElement(element) {
  element.classList.add('hidden');
}

function clearElement(element) {
  element.innerHTML = '';
}

function addEventListenerSafe(element, event, handler) {
  if (element) {
    element.addEventListener(event, handler);
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function filterRooms(rooms, filters) {
  return rooms.filter(room => {
    // Filtro por búsqueda de texto
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = 
        room.title.toLowerCase().includes(searchLower) ||
        room.description.toLowerCase().includes(searchLower) ||
        room.location.toLowerCase().includes(searchLower) ||
        room.zone.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Filtro por zona
    if (filters.zone && filters.zone !== 'all') {
      if (room.zone !== filters.zone) return false;
    }

    // Filtro por tipo
    if (filters.type && filters.type !== 'all') {
      if (room.type !== filters.type) return false;
    }

    // Filtro por precio
    if (filters.priceRange) {
      const [minPrice, maxPrice] = filters.priceRange;
      if (room.price < minPrice || room.price > maxPrice) return false;
    }

    // Filtro por disponibilidad
    if (filters.availableOnly && !room.available) return false;

    return true;
  });
}

function sortRooms(rooms, sortBy) {
  const sortedRooms = [...rooms];
  
  switch (sortBy) {
    case 'price-low':
      return sortedRooms.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sortedRooms.sort((a, b) => b.price - a.price);
    case 'newest':
      return sortedRooms.sort((a, b) => b.id.localeCompare(a.id));
    case 'relevance':
    default:
      return sortedRooms;
  }
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePhone(phone) {
  const phoneRegex = /^(\+57\s?)?[0-9\s-]{10,}$/;
  return phoneRegex.test(phone);
}

function validateForm(formData, requiredFields) {
  const errors = {};
  
  requiredFields.forEach(field => {
    if (!formData[field] || formData[field].toString().trim() === '') {
      errors[field] = 'Este campo es requerido';
    }
  });

  if (formData.email && !validateEmail(formData.email)) {
    errors.email = 'Ingresa un email válido';
  }

  if (formData.phone && !validatePhone(formData.phone)) {
    errors.phone = 'Ingresa un teléfono válido';
  }

  if (formData.price && (isNaN(formData.price) || formData.price <= 0)) {
    errors.price = 'Ingresa un precio válido mayor a 0';
  }

  if (formData.maxOccupancy && (isNaN(formData.maxOccupancy) || formData.maxOccupancy <= 0)) {
    errors.maxOccupancy = 'Ingresa una capacidad válida mayor a 0';
  }

  return errors;
}

function clearAllNotifications() {
  const notifications = document.querySelectorAll('.notification');
  notifications.forEach(notification => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  });
}

function showNotification(message, type = 'success') {
  // Crear elemento de notificación
  const notification = createElement('div', `notification notification-${type}`);
  notification.innerHTML = `
    <div class="notification-content">
      <span>${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `;

  // Calcular posición basada en notificaciones existentes
  const existingNotifications = document.querySelectorAll('.notification');
  const topOffset = 20 + (existingNotifications.length * 80); // 80px entre notificaciones

  // Agregar estilos inline para la notificación
  notification.style.cssText = `
    position: fixed;
    top: ${topOffset}px;
    right: 20px;
    z-index: 9999;
    max-width: 400px;
    padding: 1rem;
    border-radius: var(--radius);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    animation: slideIn 0.3s ease-out;
    transition: top 0.3s ease-out;
    ${type === 'success' ? 'background-color: #10b981; color: white;' : ''}
    ${type === 'error' ? 'background-color: #ef4444; color: white;' : ''}
    ${type === 'info' ? 'background-color: #3b82f6; color: white;' : ''}
  `;

  document.body.appendChild(notification);

  // Manejar cierre
  const closeBtn = notification.querySelector('.notification-close');
  const closeNotification = () => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
        // Reposicionar notificaciones restantes
        repositionNotifications();
      }
    }, 300);
  };

  closeBtn.addEventListener('click', closeNotification);

  // Auto cerrar después de 5 segundos
  setTimeout(closeNotification, 5000);

  return notification;
}

function repositionNotifications() {
  const notifications = document.querySelectorAll('.notification');
  notifications.forEach((notification, index) => {
    const topOffset = 20 + (index * 80);
    notification.style.top = `${topOffset}px`;
  });
}

// Agregar animaciones CSS para notificaciones
const notificationStyles = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }

  .notification-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .notification-close {
    background: none;
    border: none;
    color: inherit;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0.8;
  }

  .notification-close:hover {
    opacity: 1;
  }
`;

// Inyectar estilos de notificaciones
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Agregar listener global para cerrar notificaciones con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    clearAllNotifications();
  }
});