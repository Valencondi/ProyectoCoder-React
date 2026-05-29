export const products = [
  {
    id: 'gpu-rtx-3060-ti',
    name: 'GeForce RTX 3060 Ti Outlet',
    brand: 'NVIDIA',
    category: 'nvidia',
    condition: 'Usada, testeada',
    memory: '8 GB GDDR6',
    price: 285000,
    stock: 4,
    image: 'https://statics.qloud.com.ar/318/22-10-2024-03-10-47_zt-a30620h-10p-image-01.jpg',
    description:
      'Placa ideal para gaming en 1080p y 1440p. Incluye mantenimiento preventivo, limpieza y pruebas de temperatura.',
  },
  {
    id: 'gpu-rx-6700-xt',
    name: 'Radeon RX 6700 XT Reacondicionada',
    brand: 'AMD',
    category: 'amd',
    condition: 'Reacondicionada',
    memory: '12 GB GDDR6',
    price: 330000,
    stock: 3,
    image: 'https://statics2.qloud.com.ar/318/03-10-2024-05-10-01_6143393acf2d610dc61207d3_6700_XT_Merc_319_Box_Mockup_100.jpg',
    description:
      'GPU con excelente rendimiento para juegos actuales. Se entrega con garantía de funcionamiento por 90 días.',
  },
  {
    id: 'gpu-rtx-3070',
    name: 'GeForce RTX 3070 Outlet',
    brand: 'NVIDIA',
    category: 'nvidia',
    condition: 'Usada premium',
    memory: '8 GB GDDR6',
    price: 415000,
    stock: 2,
    image: 'https://statics.qloud.com.ar/318/26-01-2025-09-01-23_3-PNY-GeForce-RTX-3070-DF-M-la.png',
    description:
      'Modelo de alto rendimiento para creadores y jugadores. Incluye benchmarks y control de estabilidad.',
  },
  {
    id: 'gpu-rx-580',
    name: 'Radeon RX 580 Outlet',
    brand: 'AMD',
    category: 'amd',
    condition: 'Usada económica',
    memory: '8 GB GDDR5',
    price: 98000,
    stock: 0,
    image: 'https://cdn.qloud.ar/318/02-04-2026-02-04-22_580xfx.webp',
    description:
      'Opción accesible para equipos de entrada. Actualmente sin stock, visible para mostrar renderizado condicional.',
  },
  {
    id: 'gpu-gtx-1660-super',
    name: 'GeForce GTX 1660 Super',
    brand: 'NVIDIA',
    category: 'outlet',
    condition: 'Outlet con caja',
    memory: '6 GB GDDR6',
    price: 175000,
    stock: 5,
    image: 'https://statics.qloud.com.ar/318/28-03-2025-05-03-52_zt-t16620f-10l_image61.jpg',
    description:
      'Producto outlet orientado a PCs gamer de presupuesto medio. Buen consumo y bajo nivel de ruido.',
  },
  {
    id: 'gpu-rx-7600',
    name: 'Radeon RX 7600 Open Box',
    brand: 'AMD',
    category: 'outlet',
    condition: 'Open box',
    memory: '8 GB GDDR6',
    price: 295000,
    stock: 6,
    image: 'https://static.nb.com.ar/img/a413e0be28bfeb013b981c3ebdded7da.jpeg',
    description:
      'Placa moderna para equipos eficientes. Producto abierto para exhibición y verificado antes de la venta.',
  },
]

export const getProducts = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(products), 600)
  })

export const getProductsByCategory = (categoryId) =>
  new Promise((resolve) => {
    setTimeout(
      () => resolve(products.filter((product) => product.category === categoryId)),
      600,
    )
  })

export const getProductById = (itemId) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(products.find((product) => product.id === itemId)), 600)
  })
