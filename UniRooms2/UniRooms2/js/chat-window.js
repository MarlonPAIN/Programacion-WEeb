// Componente Chat Window
function createChatWindow() {
  const chatContainer = createElement('div', '');
  
  function render(state) {
    if (!state.chatOpen) {
      chatContainer.innerHTML = `
        <button id="chat-toggle" class="chat-toggle">
          <i data-lucide="message-circle"></i>
        </button>
      `;
    } else {
      chatContainer.innerHTML = `
        <div class="chat-window">
          <div class="chat-header">
            <div>
              <h4 style="margin: 0; color: inherit;">Soporte RoomFinder</h4>
              <p style="margin: 0; font-size: 0.75rem; opacity: 0.8;">En línea</p>
            </div>
            <button id="chat-close" style="background: none; border: none; color: inherit; cursor: pointer;">
              <i data-lucide="x"></i>
            </button>
          </div>
          
          <div class="chat-messages" id="chat-messages">
            ${state.chatMessages.map(message => `
              <div style="margin-bottom: 1rem; ${message.sender === 'user' ? 'text-align: right;' : ''}">
                <div style="
                  display: inline-block;
                  max-width: 80%;
                  padding: 0.5rem 0.75rem;
                  border-radius: 1rem;
                  font-size: 0.875rem;
                  ${message.sender === 'user' 
                    ? 'background-color: var(--primary); color: var(--primary-foreground);' 
                    : 'background-color: var(--muted); color: var(--foreground);'
                  }
                ">
                  ${message.text}
                </div>
                <div style="font-size: 0.75rem; color: var(--muted-foreground); margin-top: 0.25rem;">
                  ${message.timestamp.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            `).join('')}
          </div>
          
          <div class="chat-input-area">
            <input 
              type="text" 
              id="chat-input" 
              class="input" 
              placeholder="Escribe tu mensaje..."
              style="flex: 1;"
            >
            <button id="chat-send" class="btn btn-primary">
              <i data-lucide="send"></i>
            </button>
          </div>
        </div>
      `;
    }

    // Event listeners
    const chatToggle = chatContainer.querySelector('#chat-toggle');
    const chatClose = chatContainer.querySelector('#chat-close');
    const chatInput = chatContainer.querySelector('#chat-input');
    const chatSend = chatContainer.querySelector('#chat-send');
    const chatMessages = chatContainer.querySelector('#chat-messages');

    chatToggle?.addEventListener('click', () => {
      appState.toggleChat();
    });

    chatClose?.addEventListener('click', () => {
      appState.toggleChat();
    });

    const sendMessage = () => {
      const message = chatInput?.value.trim();
      if (message) {
        appState.addChatMessage(message, 'user');
        chatInput.value = '';
      }
    };

    chatSend?.addEventListener('click', sendMessage);

    chatInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });

    // Auto scroll to bottom
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Focus input when chat opens
    if (state.chatOpen && chatInput) {
      setTimeout(() => {
        chatInput.focus();
      }, 100);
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
    render(state);
  });

  // Render inicial
  render(appState.state);

  return chatContainer;
}