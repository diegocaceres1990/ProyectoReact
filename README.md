# Proyecto Final - Mini Tienda en Línea

## 1. Colecciones en Firestore (20%)

Se crearon las colecciones `usuarios`, `productos` y `ordenes` en Firebase Firestore.

![Colecciones en Firestore](evidencias/colecciones.jpg)

## 2. Vista de Catálogo de Productos (20%)

Vista que muestra los productos obtenidos desde la colección `productos` de Firestore. Incluye imagen, nombre, precio y un campo numérico para seleccionar la cantidad de cada producto.

![Catálogo de productos](evidencias/image.jpg)
![Catálogo de productos 2](evidencias/image2.jpg)

## 3. Carrito de Compras y Registro de Orden (20%)

Vista del carrito que muestra los productos agregados con su subtotal individual y el total general. Al presionar el botón "Ingresar Orden" se muestra un mensaje de confirmación y la orden se guarda en la colección `ordenes` de Firestore con la lista de productos en formato JSON (`JSON.stringify`) y el `usuarioId` del usuario.

![Vista del carrito](evidencias/vistacarrito.jpg)

## 4. Visualización de Órdenes (20%)

Vista que muestra todas las órdenes registradas por el usuario. Se obtiene el `usuarioId` del `localStorage` y se filtran las órdenes correspondientes. Los productos se recuperan usando `JSON.parse`. Se muestra el nombre, imagen y precio de cada producto, así como el total por orden.

![Órdenes 1](evidencias/ordenes1.jpg)
![Órdenes 2](evidencias/ordenes2.jpg)
![Órdenes 3](evidencias/ordenes3.jpg)

## 5. Vista de Login (20%)

Vista de ingreso con un campo de correo electrónico. Al ingresar:
- Si el correo ya existe en la colección `usuarios`, se guarda el id en `localStorage` y se redirige al catálogo.
- Si no existe, se crea el documento en `usuarios`, se guarda el id en `localStorage` y se redirige al catálogo.
- Si ya hay un id guardado en `localStorage`, se redirige automáticamente al catálogo.

![Login](evidencias/login.jpg)
![Login 2](evidencias/login2.jpg)
![Login 3](evidencias/login3.jpg)
![Login 4](evidencias/login4.jpg)
