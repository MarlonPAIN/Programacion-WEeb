// Componente Search Filters
function createSearchFilters() {
  const filtersContainer = createElement('div', 'search-filters');
  
  function render(state) {
    filtersContainer.innerHTML = `
      <div class="filters-grid">
        <div class="filter-group">
          <label class="filter-label">Buscar</label>
          <input 
            type="text" 
            id="search-input" 
            class="input" 
            placeholder="Buscar por título, ubicación..."
            value="${state.filters.search}"
          >
        </div>
        
        <div class="filter-group">
          <label class="filter-label">Zona</label>
          <select id="zone-select" class="select">
            <option value="all">Todas las zonas</option>
            ${ZONES.map(zone => `
              <option value="${zone}" ${state.filters.zone === zone ? 'selected' : ''}>
                ${zone}
              </option>
            `).join('')}
          </select>
        </div>
        
        <div class="filter-group">
          <label class="filter-label">Tipo de Habitación</label>
          <select id="type-select" class="select">
            <option value="all">Todos los tipos</option>
            ${ROOM_TYPES.map(type => `
              <option value="${type.value}" ${state.filters.type === type.value ? 'selected' : ''}>
                ${type.label}
              </option>
            `).join('')}
          </select>
        </div>
        
        <div class="filter-group">
          <label class="filter-label">
            Precio: ${formatPrice(state.filters.priceRange[0])} - ${formatPrice(state.filters.priceRange[1])}
          </label>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <input 
              type="range" 
              id="price-min" 
              min="0" 
              max="1000" 
              value="${state.filters.priceRange[0]}"
              class="slider-thumb"
              style="flex: 1;"
            >
            <input 
              type="range" 
              id="price-max" 
              min="0" 
              max="1000" 
              value="${state.filters.priceRange[1]}"
              class="slider-thumb"
              style="flex: 1;"
            >
          </div>
        </div>
      </div>
      
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <input 
            type="checkbox" 
            id="available-only" 
            ${state.filters.availableOnly ? 'checked' : ''}
          >
          <label for="available-only" class="filter-label" style="margin: 0;">
            Solo habitaciones disponibles
          </label>
        </div>
        
        <div style="display: flex; align-items: center; gap: 1rem;">
          <label class="filter-label">Ordenar por:</label>
          <select id="sort-select" class="select" style="width: auto; min-width: 150px;">
            <option value="relevance" ${state.filters.sortBy === 'relevance' ? 'selected' : ''}>Relevancia</option>
            <option value="price-low" ${state.filters.sortBy === 'price-low' ? 'selected' : ''}>Precio: Menor a Mayor</option>
            <option value="price-high" ${state.filters.sortBy === 'price-high' ? 'selected' : ''}>Precio: Mayor a Menor</option>
            <option value="newest" ${state.filters.sortBy === 'newest' ? 'selected' : ''}>Más Recientes</option>
          </select>
        </div>
      </div>
      
      <div style="display: flex; justify-content: center; margin-top: 1rem;">
        <button id="clear-filters" class="btn btn-outline">
          <i data-lucide="x"></i>
          Limpiar Filtros
        </button>
      </div>
    `;

    // Event listeners
    const searchInput = filtersContainer.querySelector('#search-input');
    const zoneSelect = filtersContainer.querySelector('#zone-select');
    const typeSelect = filtersContainer.querySelector('#type-select');
    const priceMin = filtersContainer.querySelector('#price-min');
    const priceMax = filtersContainer.querySelector('#price-max');
    const availableOnly = filtersContainer.querySelector('#available-only');
    const sortSelect = filtersContainer.querySelector('#sort-select');
    const clearFilters = filtersContainer.querySelector('#clear-filters');

    // Debounced search
    const debouncedSearch = debounce((value) => {
      appState.setFilters({ search: value });
    }, 300);

    searchInput?.addEventListener('input', (e) => {
      debouncedSearch(e.target.value);
    });

    zoneSelect?.addEventListener('change', (e) => {
      appState.setFilters({ zone: e.target.value });
    });

    typeSelect?.addEventListener('change', (e) => {
      appState.setFilters({ type: e.target.value });
    });

    priceMin?.addEventListener('input', (e) => {
      const minValue = parseInt(e.target.value);
      const maxValue = parseInt(priceMax.value);
      if (minValue <= maxValue) {
        appState.setFilters({ priceRange: [minValue, maxValue] });
      }
    });

    priceMax?.addEventListener('input', (e) => {
      const minValue = parseInt(priceMin.value);
      const maxValue = parseInt(e.target.value);
      if (maxValue >= minValue) {
        appState.setFilters({ priceRange: [minValue, maxValue] });
      }
    });

    availableOnly?.addEventListener('change', (e) => {
      appState.setFilters({ availableOnly: e.target.checked });
    });

    sortSelect?.addEventListener('change', (e) => {
      appState.setFilters({ sortBy: e.target.value });
    });

    clearFilters?.addEventListener('click', () => {
      appState.setFilters({
        search: '',
        zone: 'all',
        type: 'all',
        priceRange: [0, 1000],
        availableOnly: false,
        sortBy: 'relevance'
      });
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
    render(state);
  });

  // Render inicial
  render(appState.state);

  return filtersContainer;
}