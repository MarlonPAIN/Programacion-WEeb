// Constantes de la aplicación
const ZONES = [
  'Villa marbella',
  'Los laureles', 
  'Las malvinas',
  'Santana',
  'Villa marina'
];

const ROOM_TYPES = [
  { value: 'single', label: 'Individual' },
  { value: 'shared', label: 'Compartida' },
  { value: 'studio', label: 'Estudio' },
  { value: 'apartment', label: 'Apartamento' }
];

const AMENITIES = [
  { id: 'wifi', label: 'Wi-Fi', icon: 'wifi' },
  { id: 'escritorio', label: 'Escritorio', icon: 'briefcase' },
  { id: 'closet', label: 'Closet', icon: 'box' },
  { id: 'calefacción', label: 'Calefacción', icon: 'thermometer' },
  { id: 'cocina', label: 'Cocina', icon: 'chef-hat' },
  { id: 'baño', label: 'Baño Privado', icon: 'bath' },
  { id: 'lavandería', label: 'Lavandería', icon: 'shirt' },
  { id: 'parqueadero', label: 'Parqueadero', icon: 'car' },
  { id: 'sala_común', label: 'Sala Común', icon: 'users' },
  { id: 'jardín', label: 'Jardín', icon: 'trees' },
  { id: 'gimnasio', label: 'Gimnasio', icon: 'dumbbell' },
  { id: 'sala_estudio', label: 'Sala de Estudio', icon: 'book' }
];

const MOCK_ROOMS = [
  {
    id: '1',
    title: 'Habitación Individual Acogedora Cerca del Campus',
    description: '¡Perfect for students! Esta habitación individual luminosa está a solo 5 minutos caminando del campus universitario principal.',
    price: 350,
    location: 'Área Central del Campus',
    zone: 'Villa marbella',
    type: 'single',
    amenities: ['wifi', 'escritorio', 'closet', 'calefacción'],
    images: [
      'https://images.unsplash.com/photo-1611234688667-76b6d8fadd75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwc3R1ZGVudCUyMGJlZHJvb218ZW58MXx8fHwxNzU4ODkyNjkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1579632151052-92f741fb9b79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc1ODg5MjcyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    owner: {
      name: 'María García',
      email: 'maria@email.com',
      phone: '+57 555-0123'
    },
    available: true,
    maxOccupancy: 1
  },
  {
    id: '2',
    title: 'Estudio Moderno Amoblado',
    description: 'Estudio completamente amoblado con cocina y baño privado. Perfecto para vivir de forma independiente.',
    price: 550,
    location: 'Distrito Universitario',
    zone: 'Los laureles',
    type: 'studio',
    amenities: ['wifi', 'cocina', 'baño', 'lavandería', 'parqueadero'],
    images: [
      'https://images.unsplash.com/photo-1646596549459-9ccf652c5d23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwc3R1ZGVudCUyMGFwYXJ0bWVudCUyMHN0dWRpb3xlbnwxfHx8fDE3NTg4OTI2OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1635368892977-0100146f12bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGFwYXJ0bWVudCUyMGtpdGNoZW58ZW58MXx8fHwxNzU4ODkyNzMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    owner: {
      name: 'Juan Pérez',
      email: 'juan@email.com',
      phone: '+57 555-0124'
    },
    available: true,
    maxOccupancy: 1
  },
  {
    id: '3',
    title: 'Habitación Compartida en Casa Estudiantil',
    description: '¡Genial para conocer gente nueva! Habitación compartida en una casa estudiantil amigable con áreas comunes.',
    price: 200,
    location: 'Villa Estudiantil',
    zone: 'Las malvinas',
    type: 'shared',
    amenities: ['wifi', 'cocina', 'sala_común', 'jardín'],
    images: [
      'https://images.unsplash.com/photo-1697567673757-51a7d8499937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGFyZWQlMjBzdHVkZW50JTIwZG9ybSUyMHJvb218ZW58MXx8fHwxNzU4ODkyNjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1579632151052-92f741fb9b79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc1ODg5MjcyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    owner: {
      name: 'Sara Rodríguez',
      email: 'sara@email.com',
      phone: '+57 555-0125'
    },
    available: true,
    maxOccupancy: 2
  },
  {
    id: '4',
    title: 'Apartamento Estudiantil de Lujo',
    description: 'Alojamiento premium con todas las comodidades incluidas. Perfecto para un ambiente de estudio cómodo.',
    price: 700,
    location: 'Distrito Premium',
    zone: 'Santana',
    type: 'apartment',
    amenities: ['wifi', 'cocina', 'baño', 'lavandería', 'parqueadero', 'gimnasio', 'sala_estudio'],
    images: [
      'https://images.unsplash.com/photo-1638282504303-46f10708366b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBiZWRyb29tfGVufDF8fHx8MTc1ODg5Mjc2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1635368892977-0100146f12bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGFwYXJ0bWVudCUyMGtpdGNoZW58ZW58MXx8fHwxNzU4ODkyNzMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    owner: {
      name: 'David Martínez',
      email: 'david@email.com',
      phone: '+57 555-0126'
    },
    available: true,
    maxOccupancy: 1
  }
];

const FEATURES = [
  {
    icon: 'search',
    title: 'Búsqueda Fácil',
    description: 'Encuentra la habitación perfecta con nuestros filtros avanzados por zona, precio y tipo de alojamiento.'
  },
  {
    icon: 'map-pin',
    title: 'Ubicaciones Estratégicas',
    description: 'Habitaciones en las mejores zonas universitarias: Villa Marbella, Los Laureles, Las Malvinas, Santana y Villa Marina.'
  },
  {
    icon: 'shield-check',
    title: 'Verificado y Seguro',
    description: 'Todos los propietarios y habitaciones son verificados para garantizar tu seguridad y tranquilidad.'
  },
  {
    icon: 'message-circle',
    title: 'Comunicación Directa',
    description: 'Chatea directamente con propietarios para resolver dudas y coordinar visitas de manera fácil y rápida.'
  }
];