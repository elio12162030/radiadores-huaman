# Especificacin de Requerimientos Funcionales
# Radiadores Huaman  Plataforma de Venta en Linea

Este documento detalla de manera exhaustiva los 15 requerimientos funcionales del sistema **Radiadores Huaman**. Cada requerimiento incluye sus actores, flujos de trabajo, reglas asociadas, condiciones y criterios de aceptacin especficos para asegurar una implementacin precisa.

---

## indice de Requerimientos

1. [RF-01: Registro de Cliente](#rf-01-registro-de-cliente)
2. [RF-02: Inicio de Sesion](#rf-02-inicio-de-sesion)
3. [RF-03: Recuperacin de Contrasena](#rf-03-recuperacin-de-contrasena)
4. [RF-04: Catalogo de Productos con Bsqueda y Filtros](#rf-04-catalogo-de-productos-con-bsqueda-y-filtros)
5. [RF-05: Detalle de Producto](#rf-05-detalle-de-producto)
6. [RF-06: Gestion del Carrito de Compras](#rf-06-gestion-del-carrito-de-compras)
7. [RF-07: Realizar Pedido](#rf-07-realizar-pedido)
8. [RF-08: Historial y Detalle de Pedidos del Cliente](#rf-08-historial-y-detalle-de-pedidos-del-cliente)
9. [RF-09: Solicitar y Gestionar Cotizaciones](#rf-09-solicitar-y-gestionar-cotizaciones)
10. [RF-10: Gestion de Productos (CRUD Administrativo)](#rf-10-gestion-de-productos-crud-administrativo)
11. [RF-11: Control de Inventario](#rf-11-control-de-inventario)
12. [RF-12: Gestion de Categorias y Marcas](#rf-12-gestion-de-categorias-y-marcas)
13. [RF-13: Panel de Control Administrativo (Dashboard)](#rf-13-panel-de-control-administrativo-dashboard)
14. [RF-14: Gestion de Pedidos (Administrador)](#rf-14-gestion-de-pedidos-administrador)
15. [RF-15: Integracin con WhatsApp](#rf-15-integracin-con-whatsapp)

---

### RF-01: Registro de Cliente

**Descripcion:**
El sistema debe permitir que un visitante (GUEST) cree una cuenta de cliente en la plataforma ingresando sus datos personales y credenciales. Al completarse con exito, se iniciar sesion automticamente y se le redirigir a la pgina de inicio.

*   **Actores:** GUEST
*   **Precondicin:** El visitante no debe tener una sesion activa en el sistema.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El visitante accede a la pgina de registro (`/auth/registro`).
2. El sistema presenta el formulario de registro solicitando: Nombre, Apellido, Email, Telefono, Contrasena y Confirmar Contrasena.
3. El visitante completa los campos y envia el formulario.
4. El sistema valida que los campos requeridos no estan vacios.
5. El sistema valida el formato de correo electronico y que la contrasena cumpla con los requisitos mnimos de seguridad definidos para la version (mnimo 6 caracteres).
6. El sistema verifica que el correo electronico no se encuentre registrado previamente.
7. El sistema cifra la contrasena utilizando `bcrypt` (factor de costo de 12).
8. El sistema registra la cuenta en la base de datos con el rol `CUSTOMER`.
9. El sistema emite un token de acceso (JWT de 15 minutos de duracin) y un token de actualizacin (Refresh Token de 7 das).
10. El sistema redirige al usuario a la pgina de inicio en estado autenticado.

#### Flujos Alternativos / Excepciones:
*   **Si el email ya est registrado:** El sistema detiene el proceso y retorna un error `409 Conflict` con el mensaje: *"Este email ya est registrado."*
*   **Si la contrasena no cumple con los requisitos de seguridad:** El sistema detiene el proceso y retorna un error `400 Bad Request` indicando el requisito de contrasena que fall.
*   **Si falta algn campo obligatorio:** El sistema detiene el proceso y retorna un error `400 Bad Request` indicando los campos faltantes.

#### Reglas de Negocio Asociadas:
*   La contrasena debe tener mnimo 6 caracteres.
*   El JWT expira en 15 minutos; el refresh token dura 7 das y rota en cada uso.

#### Postcondicin:
Usuario creado en la base de datos con rol `CUSTOMER`, sesion iniciada en el navegador y tokens de autenticacion emitidos.

#### Criterios de Aceptacin:
*   [ ] El formulario de registro solicita y valida obligatoriamente: Nombre, Apellido, Email, Telefono, Contrasena y Confirmar Contrasena.
*   [ ] Los correos con formato invlido muestran un mensaje de error visual antes de enviar el formulario.
*   [ ] Si la contrasena no cumple con los requisitos mnimos de seguridad, se muestra detalladamente qu regla se incumpli.
*   [ ] Si se intenta registrar un correo ya existente, se muestra un mensaje de error descriptivo sin crear una cuenta duplicada.
*   [ ] Al registrarse correctamente, el usuario es redirigido inmediatamente a la pgina de inicio con su sesion iniciada.
*   [ ] Se verifica en base de datos que la contrasena est cifrada con `bcrypt`.

---

### RF-02: Inicio de Sesion

**Descripcion:**
El sistema debe permitir que un usuario registrado (con rol de cliente o administrador) inicie sesion ingresando su correo electronico y contrasena. Al autenticarse correctamente, el sistema emite tokens de sesion y redirige al usuario segn su nivel de acceso.

*   **Actores:** GUEST (usuario previamente registrado)
*   **Precondicin:** El usuario debe tener una cuenta activa en el sistema.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El usuario accede a la pgina de login (`/auth/login`).
2. Ingresa su email y contrasena, y enva el formulario.
3. El sistema valida que los campos no estn vacos.
4. El sistema busca al usuario por su email y verifica que la cuenta est activa.
5. El sistema compara la contrasena provista con el hash almacenado en la base de datos utilizando `bcrypt`.
6. El sistema genera y emite un JWT de acceso y un Refresh Token.
7. El sistema registra la fecha y hora del ltimo acceso.
8. Redireccin por rol:
    *   Si es `CUSTOMER`  Redirige a la pgina de inicio (`/`).
    *   Si es `ADMIN` o `SUPER_ADMIN`  Redirige al panel administrativo (`/admin/dashboard`).

#### Flujos Alternativos / Excepciones:
*   **Si las credenciales son incorrectas:** El sistema retorna un error `401 Unauthorized` con el mensaje: *"Credenciales invlidas"*. (Por seguridad, no se especifica si el email o la contrasena son incorrectos).
*   **Si la cuenta est bloqueada por intentos fallidos:** El sistema retorna un error `403 Forbidden` indicando: *"Cuenta bloqueada. Intenta nuevamente en 15 minutos."*
*   **Si la cuenta est inactiva:** El sistema retorna un error `403 Forbidden` indicando: *"Tu cuenta ha sido desactivada."*

#### Reglas de Negocio Asociadas:
*   Despus de 5 intentos fallidos de inicio de sesion en un lapso de 15 minutos, la cuenta se bloquea temporalmente por 15 minutos.
*   El JWT expira en 15 minutos; el refresh token dura 7 das y rota en cada uso.

#### Postcondicin:
Sesion iniciada, tokens de autenticacion configurados en el cliente y ltimo acceso registrado.

#### Criterios de Aceptacin:
*   [ ] Si las credenciales son correctas, el usuario ingresa a la plataforma y es redirigido segn su rol.
*   [ ] Si el email o contrasena son incorrectos, se muestra un mensaje de error genrico que resguarde la seguridad de la cuenta.
*   [ ] Tras 5 intentos fallidos consecutivos, el sistema bloquea el acceso a la cuenta durante 15 minutos y lo notifica en pantalla.
*   [ ] Si la cuenta se encuentra desactivada administrativamente, se deniega el inicio de sesion mostrando un mensaje explicativo.

---

### RF-03: Recuperacin de Contrasena

**Descripcion:**
El sistema debe permitir que un usuario que haya olvidado su contrasena pueda restablecerla de forma segura solicitando un enlace de recuperacin enviado a su correo electronico registrado.

*   **Actores:** GUEST (usuario con cuenta existente)
*   **Precondicin:** El correo electronico ingresado debe pertenecer a una cuenta registrada.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El usuario hace clic en "Olvidaste tu contrasena?" en la pgina de login.
2. El sistema solicita el ingreso del email registrado.
3. El usuario ingresa su email y enva la solicitud.
4. El sistema genera un token nico (UUID) de un solo uso asociado a la cuenta, con un tiempo de expiracin de 1 hora.
5. El sistema enva un correo electronico al usuario que contiene el enlace `{FRONTEND_URL}/auth/reset-password?token=XXX`.
6. El usuario hace clic en el enlace del correo y carga el formulario para definir la nueva contrasena.
7. El sistema valida la existencia, el estado (no usado) y la vigencia del token.
8. El usuario ingresa y confirma su nueva contrasena.
9. El sistema valida las reglas de complejidad de la nueva contrasena.
10. El sistema cifra la contrasena con `bcrypt`, actualiza la base de datos, marca el token como utilizado y revoca todos los refresh tokens activos del usuario.

#### Flujos Alternativos / Excepciones:
*   **Si el email no est registrado:** Por razones de seguridad y para evitar la enumeracin de usuarios, el sistema muestra el mismo mensaje de xito de envo de correo, pero no realiza ninguna accin interna.
*   **Si el token de recuperacin ha expirado:** El sistema muestra un error `400 Bad Request` indicando: *"El enlace ha expirado. Solicita uno nuevo."*
*   **Si el token ya fue utilizado:** El sistema muestra un error `400 Bad Request` indicando: *"Este enlace ya fue utilizado."*

#### Reglas de Negocio Asociadas:
*   La nueva contrasena debe cumplir con los requisitos de complejidad (mnimo 8 caracteres, mayscula, minscula y nmero).
*   El token de recuperacin expira en 1 hora y se invalida inmediatamente tras su primer uso.

#### Postcondicin:
Contrasena actualizada en base de datos, token de recuperacin invalidado y sesiones de usuario anteriores revocadas.

#### Criterios de Aceptacin:
*   [ ] Si el email ingresado est registrado, se genera un registro temporal en la tabla `password_resets` y se enva un correo con el token correspondiente.
*   [ ] Si el email no existe, el sistema muestra visualmente el mismo mensaje de envo exitoso para no revelar informacin.
*   [ ] El enlace recibido en el correo permite cargar correctamente el formulario de ingreso de nueva contrasena.
*   [ ] Si el enlace tiene ms de 1 hora de emitido, se impide el cambio de contrasena mostrando un mensaje de expiracin.
*   [ ] Si se intenta usar el token por segunda vez, se muestra un mensaje indicando que ya fue utilizado.
*   [ ] Al actualizar la contrasena, se invalidan de inmediato todas las sesiones y refresh tokens activos de ese usuario.

---

### RF-04: Catalogo de Productos con Bsqueda y Filtros

**Descripcion:**
El sistema debe presentar a los visitantes y clientes un catalogo de productos paginado. Debe permitir la bsqueda de texto libre y el filtrado simultneo por categora, marca y modelo del vehculo para facilitar la localizacin de radiadores y repuestos especficos.

*   **Actores:** GUEST, CUSTOMER
*   **Precondicin:** Los productos a mostrar deben estar configurados como activos en el sistema.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El usuario accede a la seccin de catalogo (`/catalog`).
2. El sistema realiza una consulta paginada (por defecto 12 productos por pgina) cargando solo productos con `isActive = true` y `price > 0`.
3. El usuario puede ingresar un trmino en el campo de bsqueda de texto libre.
4. El sistema filtra los resultados realizando una bsqueda en el nombre, SKU y descripcin del producto. (Usa un *debounce* de 300ms en el frontend antes de disparar la consulta a la API).
5. El usuario puede aplicar uno o varios filtros combinados: Categora del producto, Marca del vehculo y Modelo del vehculo.
6. El sistema actualiza el catalogo de productos dinmicamente y refleja los filtros en los parmetros de bsqueda de la URL (ej: `/catalog?categoryId=xxx&brandId=yyy&search=hilux`).
7. El sistema muestra para cada producto: imagen principal, nombre, precio normal (o precio de promocin tachado y descuento si aplica) y estado de disponibilidad.

#### Flujos Alternativos / Excepciones:
*   **Si no existen productos que coincidan con la bsqueda o filtros:** El sistema muestra un mensaje indicando: *"No encontramos productos con esos criterios. Limpia los filtros e intenta nuevamente."*

#### Reglas de Negocio Asociadas:
*   Solo se muestran en el catalogo pblico los productos con `isActive = true` y `price > 0`.
*   Paginacin limitada a un mximo de 50 productos por pgina (12 por defecto).

#### Postcondicin:
Catalogo de productos filtrado y ordenado visible en el navegador con sincronizacin en la URL.

#### Criterios de Aceptacin:
*   [ ] Solo se listan productos activos y con precio superior a cero.
*   [ ] La bsqueda por texto libre devuelve resultados basados en coincidencias del nombre, SKU y descripcin.
*   [ ] Los filtros de Categora, Marca y Modelo de vehculo son acumulativos (combinables simultneamente).
*   [ ] Los parmetros de filtrado y bsqueda se mantienen en la URL del navegador permitiendo compartir el enlace filtrado.
*   [ ] Si la consulta no tiene resultados, se muestra un mensaje amigable sugiriendo limpiar los filtros.
*   [ ] La navegacin por pginas funciona de manera fluida y se actualiza el catalogo con los elementos correspondientes.

---

### RF-05: Detalle de Producto

**Descripcion:**
El sistema debe mostrar la ficha tcnica de detalle de un producto especfico, permitiendo ver su galera de imagenes, descripcin completa, precio, vehculos compatibles, stock disponible y opciones de compra o cotizacin.

*   **Actores:** GUEST, CUSTOMER
*   **Precondicin:** El producto solicitado debe existir y tener `isActive = true`.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El usuario hace clic sobre un producto en el catalogo.
2. El sistema carga la pgina de detalle del producto (`/catalog/producto-sku`).
3. El sistema muestra la galera de imagenes (imagen principal destacada y miniaturas interactivas).
4. El sistema presenta el nombre, SKU, descripcin del producto y compatibilidad de vehculos.
5. El sistema evala el precio y promociones del producto: si tiene un descuento activo, muestra el precio original tachado y el precio de promocin resaltado.
6. El sistema muestra un indicador visual del stock basado en reglas semnticas:
    *   Si `stock > minStock`  Badge verde: *"En stock"*
    *   Si `0 < stock <= minStock`  Badge amarillo: *"Stock limitado (X unidades)"*
    *   Si `stock = 0`  Badge rojo: *"Sin stock"*
7. El sistema habilita el selector de cantidad y el botn "Agregar al carrito" en base a la disponibilidad de stock.
8. El sistema muestra un botn "Consultar por WhatsApp" que abre una ventana con el chat y un mensaje predefinido con el nombre y SKU del producto.

#### Flujos Alternativos / Excepciones:
*   **Si el producto no existe o est desactivado:** El sistema redirige a una pgina `404 Not Found` con la opcin de regresar al catalogo.
*   **Si el stock es igual a 0:** El selector de cantidad y el botn "Agregar al carrito" se deshabilitan automticamente.

#### Reglas de Negocio Asociadas:
*   Se genera alerta de stock crtico cuando `stock <= minStock` (por defecto el valor mnimo es 5).
*   El precio con descuento debe ser menor al precio base; el descuento mximo permitido es el 80%.

#### Postcondicin:
Informacin detallada del producto desplegada en pantalla.

#### Criterios de Aceptacin:
*   [ ] La galera de imagenes permite alternar la imagen destacada principal al hacer clic sobre las miniaturas.
*   [ ] Si el producto tiene un descuento vigente, se visualiza el precio original tachado y el precio promocional en un color destacado.
*   [ ] El estado de disponibilidad de stock se muestra con cdigos de colores semnticos (verde, amarillo, rojo).
*   [ ] El selector de cantidad impide elegir un valor mayor al stock fsico disponible del producto.
*   [ ] El botn "Agregar al carrito" se encuentra bloqueado e inactivo si el producto no tiene stock.
*   [ ] El botn "Consultar por WhatsApp" abre WhatsApp en una pestaa nueva con el texto conteniendo el nombre y SKU correspondientes del producto.

---

### RF-06: Gestion del Carrito de Compras

**Descripcion:**
El sistema debe permitir a los usuarios agregar, editar cantidades, ver subtotales y eliminar productos de un carrito de compras. Para usuarios visitantes (GUEST), el carrito se almacena localmente; al iniciar sesion, se sincroniza y fusiona con el carrito guardado en el servidor.

*   **Actores:** GUEST, CUSTOMER
*   **Precondicin:** El producto a agregar debe tener stock disponible.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El usuario hace clic en "Agregar al carrito" desde el catalogo o detalle de producto.
2. El sistema valida que la cantidad seleccionada no supere el stock disponible del producto.
3. El sistema aade el producto al carrito:
    *   Si el usuario no est autenticado (GUEST)  Se guarda en `localStorage` del navegador.
    *   Si el usuario est autenticado (CUSTOMER)  Se guarda en la base de datos a travs de la API.
4. El sistema calcula y actualiza los totales y subtotales en tiempo real.
5. El precio unitario del producto se congela en el carrito en el momento de agregarlo.
6. El usuario puede modificar la cantidad del producto mediante botones `+` y `-` en la vista del carrito.
7. El usuario puede eliminar un tem o vaciar el carrito completamente.
8. **Fusin al iniciar sesion:** Cuando un GUEST inicia sesion, el sistema toma los productos de `localStorage` y los combina con el carrito del servidor. Si hay productos duplicados, suma las cantidades (respetando el lmite de stock disponible).

#### Flujos Alternativos / Excepciones:
*   **Si se supera el stock al incrementar la cantidad:** El sistema impide el incremento y muestra un mensaje indicando que no hay ms unidades disponibles.
*   **Al vaciar el carrito:** El sistema despliega un mensaje de confirmacin (`ConfirmDialog`) antes de borrar los elementos.

#### Reglas de Negocio Asociadas:
*   El precio del producto en el carrito se congela al agregarlo; no cambia aunque el precio del producto cambie en el catalogo.
*   El stock de un producto nunca puede ser menor a 0.

#### Postcondicin:
Carrito de compras actualizado y sincronizado en el dispositivo o base de datos.

#### Criterios de Aceptacin:
*   [ ] No se permite aadir al carrito una cantidad superior al stock disponible.
*   [ ] Los subtotales e importes totales se recalculan automticamente en pantalla al alterar las cantidades o remover artculos.
*   [ ] Se verifica que el precio del producto no cambie en el carrito si se actualiza el precio del producto base en la base de datos (Precio congelado).
*   [ ] Al iniciar sesion, los productos del carrito local se fusionan correctamente con el del servidor sumando cantidades de tems coincidentes.
*   [ ] La confirmacin para vaciar el carrito requiere la aceptacin por parte del usuario en un dilogo de confirmacin.

---

### RF-07: Realizar Pedido

**Descripcion:**
El sistema debe permitir a los clientes registrados confirmar la compra de los productos de su carrito de compras, ingresando la direccin de entrega y seleccionando un mtodo de pago. Este proceso debe ejecutarse bajo una transaccin atmica que valide existencias y actualice el inventario.

*   **Actores:** CUSTOMER
*   **Precondicin:** El usuario debe estar autenticado y tener al menos un producto en su carrito.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El cliente accede a la vista de carrito y presiona "Proceder al pedido".
2. El sistema presenta el resumen de los productos, precios congelados y solicita la direccin de envo (campo obligatorio) y notas de entrega (opcional).
3. El cliente confirma y enva el pedido.
4. El sistema inicia una transaccin atmica en la base de datos:
    *   Valida que haya stock suficiente para cada producto.
    *   Genera el pedido con estado `PENDING` y un cdigo correlativo nico en formato `RH-YYYY-NNNN`.
    *   Crea el detalle del pedido conservando los precios unitarios capturados del carrito.
    *   Descuenta el stock fsico de cada producto de forma automtica.
    *   Registra el movimiento de salida en el historial de auditora de inventario referenciando el pedido.
    *   Limpia el carrito de compras del usuario.
5. El sistema enva un correo electronico de confirmacin de pedido al cliente con los detalles de compra.
6. El sistema enva un correo de notificacin al administrador alertando sobre el nuevo pedido.
7. El sistema redirige al cliente a la pgina de detalle del pedido creado (`/cuenta/pedidos/{id}`).

#### Flujos Alternativos / Excepciones:
*   **Si el stock de un producto es insuficiente al confirmar el pedido:** El sistema aborta la transaccin, cancela el descuento de inventario, devuelve un error `422 Unprocessable Entity` sealando los productos sin stock y actualiza el carrito con los lmites reales de stock.
*   **Si la direccin de envo no es completada:** El sistema detiene el proceso y alerta visualmente al usuario en el formulario.

#### Reglas de Negocio Asociadas:
*   Al confirmar el pedido, el stock se descuenta automticamente de cada producto.
*   El flujo vlido de estados del pedido es: `PENDING  CONFIRMED  PROCESSING  SHIPPED  DELIVERED` o `CANCELLED`.

#### Postcondicin:
Pedido registrado con xito en estado `PENDING`, inventario actualizado, carrito de compras vaco y correos de notificacin enviados.

#### Criterios de Aceptacin:
*   [ ] El sistema exige de manera obligatoria ingresar la direccin de entrega antes de procesar el pedido.
*   [ ] Se genera un nmero de pedido nico bajo el formato `RH-YYYY-NNNN`.
*   [ ] El stock del inventario se reduce automticamente segn las cantidades compradas en el pedido.
*   [ ] El cliente recibe un correo de confirmacin con el detalle de artculos, precios y la direccin de envo establecida.
*   [ ] El pedido completado se despliega inmediatamente en el listado de pedidos del perfil del cliente.

---

### RF-08: Historial y Detalle de Pedidos del Cliente

**Descripcion:**
El sistema debe permitir a los clientes autenticados revisar el historial de sus pedidos anteriores y ver la informacin de seguimiento de un pedido individual. La cancelacin directa no se expone al cliente en la interfaz; los reembolsos o anulaciones se gestionan por atencin/admin nicamente en casos de fallas.

*   **Actores:** CUSTOMER
*   **Precondicin:** El usuario debe estar autenticado en la plataforma.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El cliente accede a su perfil y entra a la seccin "Mis Pedidos" (`/cuenta/pedidos`).
2. El sistema muestra un listado paginado de los pedidos realizados, con columnas: Nmero de Pedido, Fecha, Total y un Badge de Estado coloreado de forma semntica.
3. El cliente hace clic en un pedido para ver su detalle (`/cuenta/pedidos/{id}`).
4. El sistema presenta: informacin del cliente, direccin de envo, estado actual, lista de productos comprados con fotos y precios, y una linea de tiempo cronolgica del cambio de estados.
5. El sistema muestra el estado vigente del pedido.
6. Si existe una falla, el cliente coordina el reembolso o anulacion por atencion al cliente.
7. El sistema solicita confirmacin del cliente.
8. Al confirmar, el sistema cambia el estado del pedido a `CANCELLED`, realiza la reposicin automtica del stock de los productos del pedido y enva una notificacin por correo al administrador.

#### Flujos Alternativos / Excepciones:
*   **Si el pedido no pertenece al usuario autenticado:** El sistema bloquea el acceso y retorna un error `403 Forbidden`.
*   **Si el cliente intenta cancelar desde la interfaz:** La opcion no se muestra. Cualquier anulacion se gestiona por administracion segun el estado operativo del pedido.

#### Reglas de Negocio Asociadas:
*   Solo administracion puede gestionar anulaciones operativas de pedidos permitidos por la regla de negocio.
*   Al cancelar un pedido, el stock se repone automticamente al inventario.

#### Postcondicin:
Estado del pedido actualizado y reflejado en el historial; stock actualizado si administracion ejecuta una anulacion operativa.

#### Criterios de Aceptacin:
*   [ ] La lista de pedidos del perfil muestra correctamente todos los pedidos asociados al cliente logueado.
*   [ ] El estado de cada pedido se visualiza con los colores semnticos definidos (`PENDING` amarillo, `CONFIRMED`/`PROCESSING` azul, `SHIPPED` naranja, `DELIVERED` verde, `CANCELLED` rojo).
*   [ ] Se impide que un cliente pueda visualizar o alterar el detalle de un pedido de otro cliente.
*   [ ] La interfaz del cliente no muestra botn de cancelacion de pedido.
*   [ ] El cliente visualiza fecha, entrega, pago, total y estado del pedido.

---

### RF-09: Solicitar y Gestionar Cotizaciones

**Descripcion:**
El sistema debe permitir a los clientes enviar solicitudes de cotizacin personalizadas por volumen o para productos especficos, y proporcionar al administrador herramientas para revisar, cotizar precios especiales, y aprobar o rechazar dichas solicitudes.

*   **Actores:** CUSTOMER, ADMIN
*   **Precondicin:** El cliente debe estar autenticado para enviar la cotizacin.
*   **Prioridad:**  Alta

#### Flujo del Cliente (Solicitud):
1. El cliente accede al formulario "Solicitar Cotizacin" desde el detalle de un producto o desde su panel de cuenta.
2. Agrega uno o ms productos indicando la cantidad deseada, o describe su requerimiento en un campo de texto libre.
3. Opcionalmente, ingresa un mensaje detallando su consulta o necesidad B2B y enva la solicitud.
4. El sistema registra la cotizacin con estado `PENDING` y confirma la recepcin al cliente.
5. El cliente puede consultar el estado y respuestas de sus cotizaciones en `/cuenta/cotizaciones`.

#### Flujo del Administrador (Gestion):
1. El administrador accede al listado de cotizaciones en el panel administrativo. Las cotizaciones con estado `PENDING` se resaltan visualmente.
2. El administrador selecciona una cotizacin para abrir su vista de detalle.
3. El administrador procesa la cotizacin:
    *   **Responder:** Ingresa precios unitarios personalizados y notas. El estado de la cotizacin cambia a `REVIEWED`.
    *   **Aprobar:** Confirma la cotizacin valorada estableciendo una vigencia de 7 das. El estado cambia a `APPROVED`.
    *   **Rechazar:** Rechaza la cotizacin indicando los motivos. El estado cambia a `REJECTED`.
4. El sistema notifica al cliente por correo electronico tras cada cambio de estado de su cotizacin.

#### Reglas de Negocio Asociadas:
*   Las cotizaciones aprobadas tienen un perodo mximo de validez de 7 das naturales.
*   Flujo de estados de cotizacin: `PENDING  REVIEWED  APPROVED` o `REJECTED`.

#### Postcondicin:
Cotizacin procesada, estado actualizado en la base de datos y cliente notificado del resultado.

#### Criterios de Aceptacin:
*   [ ] El cliente puede registrar una solicitud de cotizacin seleccionando productos y cantidades o describiendo su requerimiento en texto.
*   [ ] Las cotizaciones enviadas aparecen inmediatamente en el historial del cliente en estado `PENDING`.
*   [ ] El administrador puede ver, cotizar montos especficos y guardar la respuesta de la cotizacin en el panel.
*   [ ] El sistema enva una notificacin por correo electronico al cliente cuando el administrador actualiza el estado de la cotizacin.
*   [ ] Las cotizaciones en estado `APPROVED` muestran de forma visible la fecha lmite de validez de 7 das.

---

### RF-10: Gestion de Productos (CRUD Administrativo)

**Descripcion:**
El sistema debe permitir que los administradores creen, modifiquen, desactiven y eliminen productos del catalogo. Asimismo, debe proveer mecanismos para la carga masiva y ordenamiento de imagenes en la nube y la asociacin de compatibilidades de vehculos.

*   **Actores:** ADMIN, SUPER_ADMIN
*   **Precondicin:** El administrador debe contar con una sesion activa.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal (Crear / Editar):
1. El administrador accede a `/admin/productos` y presiona "Nuevo Producto" (o "Editar" en un producto existente).
2. El sistema despliega un formulario que requiere: Nombre, SKU nico, Descripcion, Categora, Marca, Precio, Stock Inicial y Stock Mnimo.
3. El administrador carga hasta 10 imagenes para el producto. El sistema las valida y las sube al servicio en la nube (Cloudinary) a travs de la API.
4. El administrador selecciona las marcas y modelos de vehculos con los que el producto es compatible.
5. El administrador guarda los cambios. El sistema valida los datos en el servidor y actualiza la base de datos de manera consistente.

#### Flujos Alternativos / Excepciones:
*   **Si el SKU ingresado ya est asignado a otro producto:** El sistema retorna un error `409 Conflict` con el mensaje: *"Este SKU ya est registrado por otro producto."*
*   **Si se intenta subir un archivo que no sea una imagen permitida o supere los 5MB:** El sistema bloquea la carga y muestra un error indicando las restricciones.
*   **Si se intenta eliminar un producto con historial de pedidos:** El sistema impide la eliminacin fsica retornando un error `422 Unprocessable Entity` y sugiere cambiar el estado a inactivo (`isActive = false`).

#### Reglas de Negocio Asociadas:
*   Cada producto debe contar con un SKU nico e irrepetible en el sistema.
*   No se puede publicar un producto activo sin al menos una imagen asociada.
*   Un producto desactivado (`isActive = false`) se oculta automticamente del catalogo pblico.

#### Postcondicin:
Catalogo de productos actualizado en la base de datos e imagenes sincronizadas en Cloudinary.

#### Criterios de Aceptacin:
*   [ ] El formulario valida obligatoriamente que el SKU no se encuentre duplicado en la base de datos antes de guardar.
*   [ ] Las imagenes cargadas se almacenan y sirven desde Cloudinary, guardando nicamente las URLs en la base de datos.
*   [ ] Se restringe la carga de imagenes superiores a 5MB y formatos no soportados (solo JPEG, PNG y WebP).
*   [ ] Se impide borrar fsicamente productos que cuenten con pedidos previos asociados en el sistema, permitiendo solo su desactivacin.
*   [ ] Al cambiar el estado de un producto a `isActive = false`, este desaparece del catalogo pblico de inmediato.

---

### RF-11: Control de Inventario

**Descripcion:**
El sistema debe permitir al administrador monitorear el stock de los productos en tiempo real, realizar ajustes manuales de entrada o salida documentados y revisar una bitcora detallada con el historial de todos los movimientos de inventario.

*   **Actores:** ADMIN, SUPER_ADMIN
*   **Precondicin:** El administrador debe estar autenticado en el sistema.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal (Ajuste de Stock):
1. El administrador accede a la seccin de inventario en el panel administrativo.
2. El sistema presenta una tabla con los productos, SKU, stock actual, stock mnimo y estado del stock. Los productos con stock bajo (`stock <= minStock`) se resaltan en color de alerta.
3. El administrador selecciona un producto y hace clic en "Ajustar Stock".
4. El sistema solicita seleccionar el tipo de movimiento (`Entrada`, `Salida` o `Ajuste`), la cantidad de unidades y un motivo justificado (campo obligatorio).
5. El administrador confirma la accin.
6. El sistema actualiza el stock del producto en la base de datos y registra el movimiento de inventario con todos los metadatos correspondientes en una transaccin atmica.

#### Flujos Alternativos / Excepciones:
*   **Si el ajuste de tipo Salida o Ajuste deja el stock en valores negativos:** El sistema interrumpe el proceso y devuelve un error `422 Unprocessable Entity` bloqueando el cambio.

#### Reglas de Negocio Asociadas:
*   El stock de un producto nunca puede ser inferior a cero.
*   Cualquier movimiento de inventario (automtico o manual) debe quedado registrado de forma permanente detallando: usuario autor, fecha, cantidad, tipo de movimiento y motivo.

#### Postcondicin:
Stock del producto actualizado e historial de movimientos registrado para auditora.

#### Criterios de Aceptacin:
*   [ ] La interfaz de inventario resalta visualmente los registros de productos cuyo stock sea menor o igual al mnimo configurado.
*   [ ] No se permite realizar ajustes que resulten en valores de stock negativos para ningn producto.
*   [ ] El sistema exige rellenar el campo de motivo al realizar cualquier ajuste manual de inventario.
*   [ ] Cada venta o cancelacin de pedido genera de forma automtica su respectivo registro en el historial de movimientos de inventario referenciando el pedido.

---

### RF-12: Gestion de Categorias y Marcas

**Descripcion:**
El sistema debe permitir al administrador crear, modificar y eliminar las categorias de los productos y la estructura jerrquica de marcas y modelos de vehculos que sirven de filtros para la navegacin en el catalogo de clientes.

*   **Actores:** ADMIN, SUPER_ADMIN
*   **Precondicin:** El administrador debe estar autenticado en el sistema.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El administrador navega a la seccin de configuracion de catalogo en el panel de control.
2. Para gestionar categorias: Puede agregar categorias (nombre obligatorio, slug autogenerado a partir del nombre).
3. Para gestionar marcas y modelos: Puede crear marcas de vehculos y, para cada marca, aadir modelos especficos con su respectivo rango de aos.
4. El administrador puede modificar nombres, imagenes de marcas o desactivar elementos.
5. El sistema valida que los datos ingresados no generen duplicados conflictivos y actualiza la base de datos de manera oportuna.

#### Flujos Alternativos / Excepciones:
*   **Si se intenta eliminar una categora con productos asignados:** El sistema detiene la operacin y devuelve un error `422 Unprocessable Entity` indicando que se deben reasignar los productos primero.
*   **Si se intenta eliminar una marca o modelo con compatibilidades vigentes:** El sistema bloquea el borrado retornando un error `422 Unprocessable Entity`.

#### Reglas de Negocio Asociadas:
*   Los slugs de categorias y marcas deben ser nicos y seguir un formato URL amigable.

#### Postcondicin:
Estructura de taxonomas y compatibilidades actualizada en la base de datos y disponible en los filtros del catalogo pblico.

#### Criterios de Aceptacin:
*   [ ] El sistema impide la eliminacin de categorias si estas contienen productos activos o inactivos vinculados.
*   [ ] El sistema impide la eliminacin de marcas y modelos si existen productos asociados a ellos.
*   [ ] Al filtrar por marca en el catalogo pblico, el selector de modelos muestra exclusivamente los modelos pertenecientes a dicha marca.
*   [ ] El slug de una categora se genera de manera automtica limpiando tildes, caracteres especiales y espacios.

---

### RF-13: Panel de Control Administrativo (Dashboard)

**Descripcion:**
El sistema debe proveer al administrador un panel de control con indicadores de rendimiento (KPIs), mtricas de negocio actualizadas en tiempo real, grficos analticos de ventas y alertas operativas de inventario y pedidos pendientes.

*   **Actores:** ADMIN, SUPER_ADMIN
*   **Precondicin:** El usuario debe iniciar sesion con rol administrativo.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El administrador inicia sesion y es redirigido al dashboard (`/admin/dashboard`).
2. El sistema consulta y calcula las mtricas principales de negocio:
    *   **Ventas del da:** Suma de pedidos en estado `DELIVERED` del da en curso.
    *   **Pedidos pendientes:** Cantidad de pedidos en estado `PENDING`.
    *   **Stock crtico:** Cantidad de productos con stock en nivel crtico (`stock <= minStock`).
    *   **Ingresos del mes:** Suma de pedidos entregados (`DELIVERED`) en el mes actual.
3. El sistema dibuja un grfico interactivo de la evolucin de ventas en base al perodo seleccionado (Hoy, Semana, Mes, Ao).
4. El sistema presenta tablas resumen con:
    *   Los ltimos 5 pedidos recibidos.
    *   Los productos que requieren reposicin urgente.
    *   Los 5 productos ms vendidos del mes actual.
5. El administrador visualiza la informacin consolidada de manera inmediata.

#### Reglas de Negocio Asociadas:
*   Para los grficos de ventas y mtricas monetarias solo se toman en cuenta los pedidos en estado `DELIVERED` o `CONFIRMED`.
*   El tiempo de respuesta del backend para el dashboard debe ser inferior a los 500ms.

#### Postcondicin:
Panel de control desplegado con datos analticos de ventas e inventario actualizados.

#### Criterios de Aceptacin:
*   [ ] Las tarjetas de KPI muestran la sumatoria correcta y en tiempo real de las ventas, pedidos e inventario crtico de la base de datos.
*   [ ] El grfico de evolucin de ventas responde de forma interactiva y actualiza sus valores al cambiar los filtros de tiempo (da, semana, mes, ao).
*   [ ] La tabla de stock crtico lista de manera priorizada los productos con existencias por debajo del umbral mnimo de seguridad.
*   [ ] El tiempo de carga de las mtricas principales del dashboard se mantiene por debajo del lmite de 500ms.

---

### RF-14: Gestion de Pedidos (Administrador)

**Descripcion:**
El sistema debe permitir que los administradores listen todos los pedidos, accedan a los detalles completos de cada orden de compra y controlen su estado de despacho siguiendo la mquina de estados lgica y permitiendo la exportacin de reportes a formato CSV.

*   **Actores:** ADMIN, SUPER_ADMIN
*   **Precondicin:** El administrador debe contar con una sesion activa.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El administrador navega a la seccin de gestion de pedidos (`/admin/pedidos`).
2. El sistema despliega un listado con los pedidos, mostrando: Cdigo, Cliente, Email, Importe Total, Estado y Fecha. Permite filtrar por estado y por rango de fechas.
3. El administrador hace clic en un pedido para ver su detalle (`/admin/pedidos/{id}`).
4. El sistema presenta la informacin de facturacin y entrega, el desglose de productos y el histrico de cambios de estado del pedido.
5. El administrador selecciona un nuevo estado para el pedido mediante un selector.
6. El sistema analiza el estado actual y muestra nicamente las transiciones lgicas permitidas:
    *   `PENDING`  `CONFIRMED` o `CANCELLED`
    *   `CONFIRMED`  `PROCESSING` o `CANCELLED`
    *   `PROCESSING`  `SHIPPED`
    *   `SHIPPED`  `DELIVERED`
7. El administrador confirma el cambio de estado y el sistema lo procesa en base de datos.
8. Al cambiar el estado, se genera un registro en el log de auditora y se enva una notificacin por correo al cliente.
9. **Exportar CSV:** El administrador puede presionar "Exportar" para descargar un archivo con formato CSV de los pedidos filtrados con codificacin UTF-8 con BOM.

#### Flujos Alternativos / Excepciones:
*   **Si el pedido est en estado `DELIVERED` o `CANCELLED`:** El sistema bloquea el selector de cambios de estado e impide cualquier modificacin.
*   **Al cancelar un pedido desde el panel:** El sistema repone de manera automtica el stock de los productos contenidos en el pedido y registra el reingreso en inventario.

#### Reglas de Negocio Asociadas:
*   No es posible saltarse estados en la secuencia de envo del pedido.
*   La cancelacin del pedido restituye automticamente la cantidad de stock descontada al crearse el pedido.

#### Postcondicin:
Estado del pedido actualizado en la base de datos y movimientos de stock aplicados de ser necesario.

#### Criterios de Aceptacin:
*   [ ] El sistema bloquea las transiciones de estado que no respeten el flujo secuencial establecido.
*   [ ] Los pedidos en estado finalizado (`DELIVERED` o `CANCELLED`) no pueden volver a ser modificados de estado.
*   [ ] Al cancelar un pedido desde la interfaz administrativa, el stock del inventario se incrementa de forma inmediata con las unidades correspondientes.
*   [ ] El archivo CSV exportado codifica los datos usando UTF-8 con BOM, previniendo errores de visualizacin de caracteres especiales (tildes, ees) en Excel.

---

### RF-15: Integracin con WhatsApp

**Descripcion:**
El sistema debe integrar botones dinmicos de contacto rpido por WhatsApp en la interfaz pblica de la plataforma para permitir que los usuarios aclaren dudas o inicien consultas comerciales de forma directa y gil con el negocio.

*   **Actores:** GUEST, CUSTOMER
*   **Precondicin:** El nmero de WhatsApp del negocio debe estar correctamente configurado en las variables de entorno de la aplicacin.
*   **Prioridad:**  Alta (Crtico para el MVP)

#### Flujo Principal:
1. El usuario navega por la plataforma web pblica.
2. El sistema evala la presencia de la variable de entorno `VITE_WHATSAPP_NUMBER`:
    *   **Botn Flotante Global:** Se renderiza de manera fija en la esquina inferior derecha de todas las pginas del sitio pblico. Al hacer clic, abre una pestaa hacia WhatsApp con el mensaje: *"Hola, necesito informacin sobre sus productos."*
    *   **Botn en Ficha de Producto:** Se muestra junto al botn de agregar al carrito en la vista detallada de cada producto. Al hacer clic, abre WhatsApp con un mensaje preconfigurado que incluye detalles del producto: *"Hola, me interesa el producto: [Nombre del Producto] (SKU: [SKU])."*
3. El usuario hace clic en alguno de los botones y es redirigido a la aplicacin o version web de WhatsApp para continuar la conversacin con un agente de ventas de Radiadores Huaman.

#### Flujos Alternativos / Excepciones:
*   **Si la variable de entorno `VITE_WHATSAPP_NUMBER` no se encuentra configurada:** El sistema oculta automticamente todos los botones de WhatsApp de la interfaz de la plataforma para evitar enlaces cados o rotos.

#### Reglas de Negocio Asociadas:
*   El nmero telefnico debe estar en formato internacional completo (ej: `51999999999`).
*   Los enlaces de contacto deben abrirse exclusivamente en una pestaa nueva del navegador (`target="_blank"`).

#### Postcondicin:
Enlace de contacto de WhatsApp generado dinmicamente segn la configuracion de la plataforma.

#### Criterios de Aceptacin:
*   [ ] El botn flotante global es visible en todas las pginas pblicas sin obstaculizar la lectura u otros botones importantes.
*   [ ] El botn en la pgina de detalle de producto genera un mensaje personalizado que incluye el nombre del producto y su SKU.
*   [ ] Los botones abren el chat de WhatsApp en una pestaa nueva del navegador.
*   [ ] Si se elimina o vaca la variable de entorno correspondiente, los botones no son visibles en la interfaz pblica de la pgina.
