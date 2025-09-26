// Gestión del estado global de la aplicación
class AppState {
  constructor() {
    this.state = {
      userType: 'student',
      isLoggedIn: false,
      currentView: 'home',
      selectedRoom: null,
      rooms: [...MOCK_ROOMS],
      filters: {
        search: '',
        zone: 'all',
        type: 'all',
        priceRange: [0, 1000],
        availableOnly: false,
        sortBy: 'relevance'
      },
      chatOpen: false,
      chatMessages: [
        {
          id: '1',
          text: '¡Hola! ¿En qué puedo ayudarte hoy?',
          sender: 'support',
          timestamp: new Date()
        }
      ]
    };
    
    this.listeners = [];
    this.loadFromStorage();
  }

  // Suscribirse a cambios de estado
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notificar cambios a todos los suscriptores
  notify() {
    this.listeners.forEach(listener => listener(this.state));
    this.saveToStorage();
  }

  // Actualizar estado
  setState(updates) {
    this.state = { ...this.state, ...updates };
    this.notify();
  }

  // Actualizar filtros
  setFilters(filters) {
    this.state.filters = { ...this.state.filters, ...filters };
    this.notify();
  }

  // Cambiar vista
  setView(view, data = {}) {
    // Limpiar notificaciones al cambiar de vista
    if (typeof clearAllNotifications === 'function') {
      clearAllNotifications();
    }
    
    const updates = { currentView: view, ...data };
    this.setState(updates);
  }

  // Gestión de habitaciones
  addRoom(room) {
    const newRoom = {
      ...room,
      id: Date.now().toString(),
      available: true,
      images: room.images || ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80']
    };
    
    this.state.rooms = [...this.state.rooms, newRoom];
    this.notify();
    return newRoom;
  }

  updateRoom(roomId, updates) {
    this.state.rooms = this.state.rooms.map(room => 
      room.id === roomId ? { ...room, ...updates } : room
    );
    this.notify();
  }

  deleteRoom(roomId) {
    this.state.rooms = this.state.rooms.filter(room => room.id !== roomId);
    this.notify();
  }

  // Obtener habitaciones filtradas
  getFilteredRooms() {
    const filtered = filterRooms(this.state.rooms, this.state.filters);
    return sortRooms(filtered, this.state.filters.sortBy);
  }

  // Gestión de chat
  addChatMessage(text, sender = 'user') {
    const message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date()
    };

    this.state.chatMessages = [...this.state.chatMessages, message];
    this.notify();

    // Simular respuesta automática del soporte
    if (sender === 'user') {
      setTimeout(() => {
        this.addAutoReply(text);
      }, 1000);
    }
  }

  addAutoReply(userMessage) {
    const responses = [
      '¡Gracias por tu consulta! Un agente te contactará pronto.',
      'Entiendo tu pregunta. ¿Hay algo específico en lo que pueda ayudarte?',
      'Perfecto, hemos recibido tu mensaje. Te responderemos a la brevedad.',
      'Excelente pregunta. Déjame revisar esa información para ti.',
      '¡Gracias por contactarnos! ¿Te puedo ayudar con algo más?'
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    this.addChatMessage(randomResponse, 'support');
  }

  toggleChat() {
    this.setState({ chatOpen: !this.state.chatOpen });
  }

  // Autenticación
  login(credentials) {
    // Simular autenticación
    this.setState({ 
      isLoggedIn: true,
      currentView: 'home'
    });
    showNotification('¡Bienvenido! Has iniciado sesión correctamente.', 'success');
  }

  logout() {
    // Limpiar notificaciones antes del logout
    if (typeof clearAllNotifications === 'function') {
      clearAllNotifications();
    }
    
    this.setState({ 
      isLoggedIn: false,
      currentView: 'home'
    });
    showNotification('Has cerrado sesión correctamente.', 'info');
  }

  // Persistencia en localStorage
  saveToStorage() {
    try {
      const dataToSave = {
        userType: this.state.userType,
        isLoggedIn: this.state.isLoggedIn,
        rooms: this.state.rooms,
        chatMessages: this.state.chatMessages
      };
      localStorage.setItem('roomfinder_state', JSON.stringify(dataToSave));
    } catch (error) {
      console.warn('No se pudo guardar el estado:', error);
    }
  }

  loadFromStorage() {
    try {
      const saved = localStorage.getItem('roomfinder_state');
      if (saved) {
        const parsedData = JSON.parse(saved);
        this.state = {
          ...this.state,
          ...parsedData,
          currentView: 'home', // Siempre empezar en home
          selectedRoom: null,
          chatOpen: false
        };
      }
    } catch (error) {
      console.warn('No se pudo cargar el estado guardado:', error);
    }
  }

  // Resetear estado
  reset() {
    this.state = {
      userType: 'student',
      isLoggedIn: false,
      currentView: 'home',
      selectedRoom: null,
      rooms: [...MOCK_ROOMS],
      filters: {
        search: '',
        zone: 'all',
        type: 'all',
        priceRange: [0, 1000],
        availableOnly: false,
        sortBy: 'relevance'
      },
      chatOpen: false,
      chatMessages: [
        {
          id: '1',
          text: '¡Hola! ¿En qué puedo ayudarte hoy?',
          sender: 'support',
          timestamp: new Date()
        }
      ]
    };
    this.notify();
  }
}

// Instancia global del estado
const appState = new AppState();