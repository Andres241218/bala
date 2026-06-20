/**
 * Catálogo de productos BalaShoes.
 *
 * Para agregar un producto nuevo, añade un objeto al array PRODUCTS.
 * Campos requeridos:
 *   - name, category, sizes, colors, price, rating, image
 * Campos opcionales de detalle (tienen valores por defecto en product.js):
 *   - description, originalPrice, stock, reviewCount, tags, features,
 *     unavailableSizes, images
 */
const COLOR_OPTIONS = [
  { id: 'negro', label: 'Negro', hex: '#1a1a1a' },
  { id: 'cognac', label: 'Cognac', hex: '#8B4513' },
  { id: 'marron', label: 'Marrón', hex: '#6B3E26' },
  { id: 'beige', label: 'Beige', hex: '#D4B896' },
  { id: 'blanco', label: 'Blanco', hex: '#F5F5F5' },
  { id: 'rosa', label: 'Rosa', hex: '#E8A0BF' },
  { id: 'azul', label: 'Azul', hex: '#2C3E6B' },
];

const CATEGORY_OPTIONS = [
  { id: 'mocasines', label: 'Mocasines' },
  { id: 'oxford', label: 'Oxford' },
  { id: 'botas', label: 'Botas' },
  { id: 'sneakers', label: 'Sneakers Premium' },
  { id: 'sandalias', label: 'Sandalias' },
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Mocasín Elegance Cognac',
    category: 'mocasines',
    sizes: [38, 39, 40, 41, 42],
    unavailableSizes: [41],
    colors: ['cognac', 'marron'],
    price: 289900,
    originalPrice: 320000,
    rating: 4.8,
    reviewCount: 48,
    stock: 15,
    badge: 'nuevo',
    image: 'https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?w=800&h=800&fit=crop',
    images: [
      'https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?w=800&h=800&fit=crop',
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?w=800&h=800&fit=crop',
      'https://images.pexels.com/photos/134064/pexels-photo-134064.jpeg?w=800&h=800&fit=crop',
    ],
    tags: ['Cuero Genuino', 'Hecho a Mano', 'Más Vendido'],
    description:
      'El Mocasín Elegance Cognac combina la tradición artesanal colombiana con un diseño contemporáneo. Confeccionado en cuero de exportación con acabados a mano, ofrece comodidad excepcional para el día a día o eventos formales.',
    features: ['Cuero de Exportación', 'Suela Antideslizante'],
  },
  {
    id: 2,
    name: 'Stiletto Florencia Primavera',
    category: 'sandalias',
    sizes: [36, 37, 38, 39],
    unavailableSizes: [36],
    colors: ['rosa', 'blanco'],
    price: 459900,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 32,
    stock: 8,
    badge: null,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=800&fit=crop',
    tags: ['Cuero Genuino', 'Hecho a Mano'],
    description:
      'Tacón stiletto con diseño floral delicado, ideal para ocasiones especiales. Estructura reforzada y plantilla acolchada para mayor confort durante horas de uso.',
    features: ['Tacón Reforzado', 'Plantilla Acolchada'],
  },
  {
    id: 3,
    name: 'The Oxford Premium',
    category: 'oxford',
    sizes: [39, 40, 41, 42, 43],
    unavailableSizes: [43],
    colors: ['negro', 'marron'],
    price: 425000,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 56,
    stock: 12,
    badge: null,
    image: 'https://images.pexels.com/photos/134064/pexels-photo-134064.jpeg?w=800&h=800&fit=crop',
    tags: ['Cuero Genuino', 'Hecho a Mano', 'Más Vendido'],
    description:
      'Oxford clásico de líneas impecables, pensado para el ejecutivo moderno. Cordones encerados y costuras dobles que garantizan durabilidad superior.',
    features: ['Costuras Dobles', 'Suela de Cuero'],
  },
  {
    id: 4,
    name: 'Sneaker Urban Beige',
    category: 'sneakers',
    sizes: [38, 39, 40, 41, 42, 43],
    unavailableSizes: [38, 43],
    colors: ['beige', 'blanco'],
    price: 350000,
    originalPrice: 399000,
    rating: 4.6,
    reviewCount: 41,
    stock: 20,
    badge: 'oferta',
    image: 'https://images.pexels.com/photos/2529159/pexels-photo-2529159.jpeg?w=800&h=800&fit=crop',
    tags: ['Cuero Genuino', 'Urbano'],
    description:
      'Sneaker premium con estilo urbano y materiales de alta calidad. Combina la comodidad de un deportivo con la elegancia del cuero genuino.',
    features: ['Plantilla Memory Foam', 'Suela Flexible'],
  },
  {
    id: 5,
    name: 'Bota Chelsea Gamuza',
    category: 'botas',
    sizes: [40, 41, 42, 43, 44],
    unavailableSizes: [44],
    colors: ['marron', 'negro'],
    price: 385000,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 37,
    stock: 10,
    badge: null,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&h=800&fit=crop',
    tags: ['Cuero Genuino', 'Hecho a Mano'],
    description:
      'Bota Chelsea en gamuza premium con elástico lateral. Versátil y elegante, perfecta para looks casuales y semi-formales en cualquier temporada.',
    features: ['Gamuza Premium', 'Forro de Piel'],
  },
  {
    id: 6,
    name: 'Sandalia Minimal Blanca',
    category: 'sandalias',
    sizes: [36, 37, 38, 39, 40],
    unavailableSizes: [],
    colors: ['blanco', 'beige'],
    price: 198000,
    originalPrice: null,
    rating: 4.5,
    reviewCount: 24,
    stock: 18,
    badge: null,
    image: 'https://images.pexels.com/photos/1703900/pexels-photo-1703900.jpeg?w=800&h=800&fit=crop',
    tags: ['Cuero Genuino', 'Minimalista'],
    description:
      'Sandalia de diseño minimalista con tiras finas en cuero liso. Ligera y cómoda, ideal para el clima cálido colombiano.',
    features: ['Cuero Liso', 'Suela Ligera'],
  },
  {
    id: 7,
    name: 'Loafers Urban Leather',
    category: 'mocasines',
    sizes: [39, 40, 41, 42],
    unavailableSizes: [42],
    colors: ['negro', 'cognac'],
    price: 312000,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 29,
    stock: 14,
    badge: 'nuevo',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?w=800&h=800&fit=crop',
    tags: ['Cuero Genuino', 'Hecho a Mano'],
    description:
      'Loafers urbanos con detalle de borla en cuero liso. Diseño versátil que transita del trabajo al fin de semana con estilo.',
    features: ['Cuero Liso', 'Suela de Goma'],
  },
  {
    id: 8,
    name: 'Oxford Clásico Negro',
    category: 'oxford',
    sizes: [38, 39, 40, 41, 42, 43],
    unavailableSizes: [38],
    colors: ['negro'],
    price: 378000,
    originalPrice: 420000,
    rating: 4.9,
    reviewCount: 62,
    stock: 11,
    badge: 'oferta',
    image: 'https://images.pexels.com/photos/1478444/pexels-photo-1478444.jpeg?w=800&h=800&fit=crop',
    tags: ['Cuero Genuino', 'Hecho a Mano', 'Más Vendido'],
    description:
      'Oxford negro atemporal con puntera cap-toe y acabado pulido. El par esencial para trajes y ocasiones de etiqueta.',
    features: ['Acabado Pulido', 'Suela de Cuero'],
  },
];

const PRICE_RANGE = {
  min: 150000,
  max: 800000,
};

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id)) || null;
}

function getCategoryLabel(categoryId) {
  return CATEGORY_OPTIONS.find((c) => c.id === categoryId)?.label || categoryId;
}

function getColorLabel(colorId) {
  return COLOR_OPTIONS.find((c) => c.id === colorId)?.label || colorId;
}

function getRecommendations(product, limit = 4) {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}
