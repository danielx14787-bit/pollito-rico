const CATEGORIAS = [
  'Promociones',
  'Combos',
  'Pollo',
  'Hamburguesas',
  'Acompañamientos',
  'Bebidas',
];

const OPCIONES_PERSONALIZACION = {
  tamanos: [
    { id: 'mediano', nombre: 'Mediano', recargo: 0 },
    { id: 'grande', nombre: 'Grande', recargo: 4000 },
  ],
  bebidas: ['Gaseosa', 'Limonada', 'Té Helado', 'Agua'],
  salsas: ['BBQ', 'Miel mostaza', 'Tártara', 'Picante'],
};

const PRODUCTOS = [
  {
    id: 'combo-crispy',
    nombre: 'Combo Crispy',
    descripcion: 'Hamburguesa de pollo crujiente con papas a la francesa y bebida.',
    precio: 24900,
    categoria: 'Promociones',
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'balde-6-piezas',
    nombre: 'Balde x 6 piezas',
    descripcion: 'Seis presas de pollo apanado extra crocante con receta secreta.',
    precio: 39900,
    categoria: 'Pollo',
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'hamburguesa-bbq',
    nombre: 'Hamburguesa BBQ',
    descripcion: 'Filete de pechuga crispy, queso cheddar fundido, tocineta y salsa BBQ.',
    precio: 18900,
    categoria: 'Hamburguesas',
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'tiras-x-4',
    nombre: 'Tiras x 4',
    descripcion: 'Cuatro lomitos de pechuga apanados acompañados de tu salsa favorita.',
    precio: 16900,
    categoria: 'Combos',
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'papas-medianas',
    nombre: 'Papas medianas',
    descripcion: 'Papas doradas y crocantes con un toque justo de sal.',
    precio: 6900,
    categoria: 'Acompañamientos',
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'gaseosa',
    nombre: 'Gaseosa 400 ml',
    descripcion: 'Bebida refrescante bien fría con hielo.',
    precio: 4500,
    categoria: 'Bebidas',
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
  },
];

const formatearCOP = (valor) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor);

export { CATEGORIAS, OPCIONES_PERSONALIZACION, PRODUCTOS, formatearCOP };
