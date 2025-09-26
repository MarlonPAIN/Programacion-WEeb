// Página Home
function createHomePage() {
  const homePage = createElement('div', '');
  
  homePage.innerHTML = `
    <!-- Hero Section -->
    <section class="hero-section">
      <div style="max-width: 1200px; margin: 0 auto;">
        <h1 class="hero-title">Encuentra tu Hogar Universitario Perfecto</h1>
        <p class="hero-subtitle">
          Conectamos estudiantes con alojamientos verificados en las mejores zonas universitarias de Medellín
        </p>
        <div class="hero-buttons">
          <button id="btn-search-rooms" class="btn btn-primary btn-lg" style="background-color: white; color: #1e40af;">
            <i data-lucide="search"></i>
            Buscar Habitaciones
          </button>
          <button id="btn-publish-room" class="btn btn-outline btn-lg" style="color: white; border-color: white;">
            <i data-lucide="plus-circle"></i>
            Publicar Habitación
          </button>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div style="text-align: center; margin-bottom: 3rem;">
        <h2>¿Por qué elegir UniRooms?</h2>
        <p style="color: var(--muted-foreground); font-size: 1.125rem;">
          La plataforma más confiable para alojamiento estudiantil
        </p>
      </div>
      
      <div class="features-grid">
        ${FEATURES.map(feature => `
          <div class="feature-card">
            <div class="feature-icon">
              <i data-lucide="${feature.icon}"></i>
            </div>
            <h3>${feature.title}</h3>
            <p style="color: var(--muted-foreground);">${feature.description}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Zones Section -->
    <section style="padding: 4rem 1rem; background-color: var(--muted);">
      <div style="max-width: 1200px; margin: 0 auto; text-align: center;">
        <h2>Zonas Disponibles</h2>
        <p style="color: var(--muted-foreground); margin-bottom: 2rem;">
          Encuentra habitaciones en las mejores ubicaciones universitarias
        </p>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
          ${ZONES.map(zone => `
            <div class="card" style="padding: 1.5rem; text-align: center; cursor: pointer; transition: transform 0.15s ease-in-out;" data-zone="${zone}">
              <div style="width: 3rem; height: 3rem; margin: 0 auto 1rem; background-color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                <i data-lucide="map-pin"></i>
              </div>
              <h4>${zone}</h4>
              <p style="color: var(--muted-foreground); font-size: 0.875rem;">
                Habitaciones disponibles
              </p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section style="padding: 4rem 1rem; background-color: white;">
      <div style="max-width: 1200px; margin: 0 auto;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; text-align: center;">
          <div>
            <div style="font-size: 2.5rem; font-weight: bold; color: var(--primary); margin-bottom: 0.5rem;">500+</div>
            <p style="color: var(--muted-foreground);">Habitaciones Verificadas</p>
          </div>
          <div>
            <div style="font-size: 2.5rem; font-weight: bold; color: var(--primary); margin-bottom: 0.5rem;">1,200+</div>
            <p style="color: var(--muted-foreground);">Estudiantes Satisfechos</p>
          </div>
          <div>
            <div style="font-size: 2.5rem; font-weight: bold; color: var(--primary); margin-bottom: 0.5rem;">50+</div>
            <p style="color: var(--muted-foreground);">Propietarios de Confianza</p>
          </div>
          <div>
            <div style="font-size: 2.5rem; font-weight: bold; color: var(--primary); margin-bottom: 0.5rem;">5</div>
            <p style="color: var(--muted-foreground);">Zonas Universitarias</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section style="padding: 4rem 1rem; background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); color: white; text-align: center;">
      <div style="max-width: 800px; margin: 0 auto;">
        <h2 style="color: white; margin-bottom: 1rem;">¿Listo para encontrar tu nuevo hogar?</h2>
        <p style="font-size: 1.125rem; margin-bottom: 2rem; opacity: 0.9;">
          Únete a miles de estudiantes que ya encontraron su alojamiento perfecto
        </p>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <button id="btn-start-search" class="btn btn-primary btn-lg" style="background-color: white; color: #1e40af;">
            <i data-lucide="arrow-right"></i>
            Comenzar Búsqueda
          </button>
          <button id="btn-learn-more" class="btn btn-outline btn-lg" style="color: white; border-color: white;">
            <i data-lucide="info"></i>
            Saber Más
          </button>
        </div>
      </div>
    </section>
  `;

  // Event listeners
  const btnSearchRooms = homePage.querySelector('#btn-search-rooms');
  const btnPublishRoom = homePage.querySelector('#btn-publish-room');
  const btnStartSearch = homePage.querySelector('#btn-start-search');
  const btnLearnMore = homePage.querySelector('#btn-learn-more');
  const zoneCards = homePage.querySelectorAll('[data-zone]');

  btnSearchRooms?.addEventListener('click', () => {
    appState.setView('search');
  });

  btnPublishRoom?.addEventListener('click', () => {
    if (appState.state.userType === 'student') {
      appState.setState({ userType: 'owner' });
    }
    appState.setView('add-room');
  });

  btnStartSearch?.addEventListener('click', () => {
    appState.setView('search');
  });

  btnLearnMore?.addEventListener('click', () => {
    showNotification('Más información próximamente en nuestra página de ayuda', 'info');
  });

  // Zone cards click handlers
  zoneCards.forEach(card => {
    card.addEventListener('click', () => {
      const zone = card.getAttribute('data-zone');
      appState.setFilters({ zone });
      appState.setView('search');
    });

    // Hover effect
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // Actualizar iconos con Lucide
  setTimeout(() => {
    if (window.lucide) {
      lucide.createIcons();
    }
  }, 100);

  return homePage;
}