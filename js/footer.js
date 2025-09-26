// Componente Footer
function createFooter() {
  const footer = createElement('footer', 'footer');
  
  footer.innerHTML = `
    <div class="footer-content">
      <div class="footer-section">
        <h3>RoomFinder</h3>
        <p>
          La plataforma líder para encontrar alojamiento universitario. 
          Conectamos estudiantes con propietarios de confianza en las mejores zonas de la ciudad.
        </p>
      </div>
      
      <div class="footer-section">
        <h3>Zonas Disponibles</h3>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <a href="#">Villa Marbella</a>
          <a href="#">Los Laureles</a>
          <a href="#">Las Malvinas</a>
          <a href="#">Santana</a>
          <a href="#">Villa Marina</a>
        </div>
      </div>
      
      <div class="footer-section">
        <h3>Servicios</h3>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <a href="#">Buscar Habitaciones</a>
          <a href="#">Publicar Habitación</a>
          <a href="#">Verificación de Propiedades</a>
          <a href="#">Soporte 24/7</a>
          <a href="#">Guía del Estudiante</a>
        </div>
      </div>
      
      <div class="footer-section">
        <h3>Contacto</h3>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <p><i data-lucide="phone"></i> +57 (300) 123-4567</p>
          <p><i data-lucide="mail"></i> info@roomfinder.co</p>
          <p><i data-lucide="map-pin"></i> Medellín, Colombia</p>
          <div style="display: flex; gap: 1rem; margin-top: 1rem;">
            <a href="#" style="display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background-color: #3b82f6; border-radius: 50%; color: white;">
              <i data-lucide="facebook"></i>
            </a>
            <a href="#" style="display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background-color: #1da1f2; border-radius: 50%; color: white;">
              <i data-lucide="twitter"></i>
            </a>
            <a href="#" style="display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background-color: #e1306c; border-radius: 50%; color: white;">
              <i data-lucide="instagram"></i>
            </a>
            <a href="#" style="display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background-color: #25d366; border-radius: 50%; color: white;">
              <i data-lucide="message-circle"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; 2024 RoomFinder. Todos los derechos reservados. | Términos de Servicio | Política de Privacidad</p>
    </div>
  `;

  // Actualizar iconos con Lucide
  setTimeout(() => {
    if (window.lucide) {
      lucide.createIcons();
    }
  }, 100);

  return footer;
}