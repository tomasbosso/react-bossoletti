# VirtualPadelStore - Frontend (React + Firestore)

## Resumen
Single Page Application (SPA) de e-commerce desarrollada con React y Vite. Consume Firestore para obtener los productos y para guardar las órdenes generadas en el checkout. Implementa carrito de compras mediante Context, rutas con React Router, y componentes separados en contenedores y de presentación.

## Características
- Listado dinámico de productos desde Firestore.
- Vista detalle por producto.
- Componente `ItemCount` para seleccionar cantidad (validaciones: mínimo 1, máximo stock).
- Oculta `ItemCount` tras agregar el producto al carrito.
- Navegación SPA con React Router (catálogo, categorías, detalle, carrito, checkout).
- Carrito gestionado por Context API (add, remove, clear, total).
- `CartWidget` muestra cantidad total de unidades.
- Generación de orden en Firestore al confirmar compra (colección `orders`).
- Mensajes condicionales y loaders (producto sin stock, carrito vacío, etc.).

## Estructura de carpetas

## Pasos para correr
1. Clonar / copiar proyecto.
2. `npm install`
3. Configurar credenciales de Firebase en `src/main.jsx`.
4. Ejecutar `npm run dev`.

## Notas
- La colección de productos está configurada como `Productos` (P mayúscula). Si tu colección se llama `productos`, cambialo en `src/data/products.js`.
- Al confirmar la compra se crea un documento en `orders` que registra `buyer`, `items`, `total` y `date`.