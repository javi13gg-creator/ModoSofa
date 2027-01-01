# ModoSofá · ¡Suelta la letra!

Abre la web en la televisión o en un portátil conectado por HDMI. Crea la sala y escanea el QR con cada móvil. El primer jugador puede iniciar la partida desde su mando. Mantened la pantalla principal abierta. Recargarla termina la sala.

Los móviles usan Supabase a través de HTTPS. Realtime avisa de los cambios y las consultas periódicas permiten continuar si falla el WebSocket. Basta con tener Internet. No se necesita cuenta. Las manos se reparten desde la pantalla principal y los votos se cuentan allí. Compartid el código solo con el grupo.

Web estática para GitHub Pages, rama main, directorio raíz. Para desarrollo local sirve la carpeta con python -m http.server 8000 y abre la dirección IP del ordenador en la red local.

## Entradas directas

- [Pantalla TV](./?tv) abre una sala nueva. Cada recarga cambia el código.
- [Gestión y mando](./?gestion) para el primer jugador. Los demás usan el QR o [Mando](./?mando).
- La gestión corresponde al primer jugador conectado. Se puede crear un perfil con foto antes de que entre otra persona escribiendo el mismo nombre. Las fotos se reducen a 96 × 96 y se comparten solo en la sesión. No uses nombres repetidos.

## Proyección

Para proyectar la pestaña usa Chrome de escritorio. En Android, si Google Home ofrece compartir una sola aplicación, prueba con Chrome para la tele y otro navegador para el mando. Comprueba que la imagen se actualiza al cambiar de aplicación. En pantallas con Presentation API se puede iniciar una sala nueva desde el diálogo de envío.

## Google Cast directo

Abre [Jugar con Chromecast](./?cast) desde Chrome en el móvil. El alta en Google Cast no está incluida. En la consola de Google Cast registra un Custom Web Receiver con URL https://javi13gg-creator.github.io/ModoSofa/receiver.html y registra tu Chromecast para probar la aplicación sin publicar. Introduce el App ID en [Configuración](./?configcast). Se guarda en ese navegador. No introduzcas credenciales.

Selecciona Enviar a TV, elige el dispositivo y crea la sala con tu nombre. Mantén el mando abierto en primer plano. La partida reside en el móvil. Recargarlo cierra la sala. El receptor solo procesa mensajes de tablero y fotos de los participantes. Las manos privadas no se envían a la televisión. Los demás móviles se conectan por Supabase al organizador mediante el QR.

Probado con emisor, receptor y conexiones entre jugadores simulados. Falta validar en Chromecast físico tras registrar la aplicación.

## Datos de las salas

El esquema modosofa almacena temporalmente salas, mandos, la última vista de cada jugador y las acciones pendientes. La función modosofa_sync valida la clave de la pantalla o de cada mando. Realtime solo transporta avisos. Las fotos y los nombres aparecen en las vistas de los participantes. No compartas el código fuera del grupo.

Al salir de la página de TV se intenta cerrar la sala y borrar sus datos. Si la página se interrumpe, la sala caduca tras diez minutos de inactividad y se elimina al crear otra. Mantén la tablet desbloqueada. La versión anterior con WebRTC y esta versión necesitan salas distintas.
