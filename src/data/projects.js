// Edita aquí tus proyectos. Para resaltar en negrita usa **palabra**.
// glyph admite: 'gem' | 'comanda' | 'bus' (íconos en components/icons.jsx)

export const projects = [
  {
    type: 'Marketplace · E-commerce',
    title: 'Aurem',
    summary: 'Marketplace multiempresa de joyería y esmeraldas con negociación en tiempo real.',
    glyph: 'gem',
    desc: 'Plataforma web donde Aurem exhibe su catálogo y, además, otras empresas sin sitio propio se registran para promocionar sus esmeraldas en bruto. Como el precio de la esmeralda es volátil, integré un **chat en tiempo real** para negociar directamente con el vendedor antes de cerrar el pago, con autenticación por roles y cobro por comisión.',
    role: 'Full-stack · Código privado',
    tags: ['.NET 8', 'API REST · JWT', 'React', 'Tailwind', 'SignalR'],
  },
  {
    type: 'Restaurante · Comandas e inventario',
    title: 'Brasas',
    summary: 'Comandas e inventario por recetas para restaurantes.',
    glyph: 'comanda',
    desc: 'Brasas maneja las **comandas** de un restaurante y controla el inventario a partir de **recetas**. Cada producto se define con su receta de insumos, así que al tomar un pedido el sistema descuenta automáticamente los ingredientes y el inventario se actualiza solo — la cocina recibe la comanda y el stock siempre refleja lo que queda.',
    role: 'Full-stack · Código privado',
    tags: ['React', '.NET', 'SQL Server', 'API REST'],
  },
  {
    type: 'Movilidad · Tiempo real',
    title: 'Tu Colectivo',
    summary: 'App de transporte público de Neiva con rutas de buses en tiempo real.',
    glyph: 'bus',
    desc: 'Aplicación de movilidad para el transporte público de Neiva. Muestra las rutas de los buses en un mapa con su posición **en tiempo real**, las paradas y el tiempo estimado de llegada, para que cada persona sepa cuándo va a pasar su colectivo y planee mejor su viaje por la ciudad.',
    role: 'Full-stack',
    tags: ['React', 'Firebase', 'Cloud Firestore', 'Google Maps', 'Geolocalización'],
  },
]
