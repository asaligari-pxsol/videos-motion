# Pxsol Agencias · reglas de piezas y lo aprendido (nov 2026)

Submarca de Pxsol que le habla a la **agencia de viajes**, no al hotel ni al pasajero. El flujo de RRSS (calendario → un frame por mes → correcciones → motion → export → Nexus) está en **`WORKFLOW-RRSS.md`**: nació cerrando diciembre de Agencias. Este archivo suma lo propio de la marca.

**Figma:** GRÁFICAS DE PRODUCTOS 2026 `N0lnfbSSEd7lvRt7JUtZ8T`, página **✅PXSOL AGENCIAS** `1610:167`. Noviembre: sección `3609:2` · diciembre: sección `3944:2`. Biblioteca de recortes y fotos generados: «BIBLIOTECA RRSS NOV» (`3608:6…15`) y «BIBLIOTECA RRSS DIC» (`3953:7`).
**Roles:** Comercial de Agencias (sus llamadas son la fuente) · Marketing aprueba · Edición arma los reels (no son tarea de Diseño).

---

## 1 · El sistema visual que ya existe en la página

- Fondo **crema `#F5F0E8`** con halos azules suaves, o **navy** con degradé. (La crema es del sistema de Agencias; la prohibición de crema de `REGLAS-DE-ORO.md` es para Hoteles.)
- **Resalte en caja:** navy sobre crema o blanca sobre navy.
- Pill con borde · botón azul **`#0064C8`** radio 20 · **Work Sans** Light, Regular e Italic.
- Logos clonados de `2115:5` (negro) y `2115:19` (blanco). Isotipo oficial `1627:1305`. Flecha «seguir deslizando» `1846:2`.
- Pantallas reales en la sección `1687:2` (Receptivo, liquidación, web de la agencia). No hay otras.
- Mirada **«agenciera» y viajera, travel & leisure, marca cara**; nunca hotelera ni de huésped (06/11).

## 2 · Reglas de Diseño

- **Sin aros** (10/11): ni detrás de los recortes ni en órbitas. «Saqué todos los aros, no iban». El aro es de Pxsol IA y no se cruza.
- **Que se entienda que se le habla a la agencia:** pill o titular que la nombre («PARA AGENCIAS DE VIAJE», «Si en tu agencia no ves…»).
- **«Poco gráfico»** se resuelve con recortes con sombra de piso, medallones con ícono que muerden tarjetas, teléfono con pantalla y ruta continua en carruseles. Faltaban **recortes y fotos de viajeros** (experiencias, agencias).
- **Fotos candid, menos stock** («menos de frente, más natural»).
- **Zona segura en 1440×1800:** 145 a los costados, 325 arriba y abajo (texto entre y 325 y 1475). Capa «GUÍA · zona segura» punteada en cada slide, apagada al exportar.
- **No repetir imágenes** ya usadas en otras secciones de la página: chequear por `imageHash`. Tampoco repetir objetos entre placas.
- **Nada de recortes de IA con letras o números falsos** (vouchers con texto tipo chino, calculadora con teclas falsas): revisar con zoom todo recorte con texto.
- **Nada vacío:** el portapapeles lleva una lista dibujada en vector, con perspectiva y tildes (aprobada llena, 30/11). Ni mapa vacío.
- **Sin fundidos ni degradés encima de la foto del mockup:** el mockup tiene que leerse.
- **Cuando se nombra WhatsApp o Excel, va su logo oficial** (SVG en `sistema-pxsol/marca/logos-terceros/originales/`: `whatsapp-logo.svg`, `excel-logo.svg`).
- Logos dentro de pantallas reales: que no queden cortados.
- **Pantallas para Mokker:** 430×932 llenas (barra de estado, contenido hasta abajo), nombradas «PARA MOKKER …». Las pasa Diseño; no tocar las piezas ya exportadas.
- Diseño reacomoda en paralelo: leer la versión vigente antes de editar.
- **Carrusel continuo con concepto** («demostrá lo buen diseñador que sos»): de la noche (navy, la espera) a la conexión (azul) y al día (crema, confirmado). Objetos a caballo entre dos placas (mismo recorte clonado con x desplazada 1440, sin keyframes) y **disposición distinta en cada placa** (texto abajo, cascada a sangre, número gigante, foto a sangre con panel que la pisa). La ruta continua: un solo path de 7×1440 clonado con x = −i·1440.
- **Objetos que funcionaron:** balanza (margen), lupa («no a ojo»), candado con llave (cada uno con su usuario), llavero (hoteles), caja de archivo (el «antes»), barra costo/margen que muestra el dato. **No funcionaron:** farol y lámpara (10/11).
- **Velo pensado para la foto** (mockup con mano sobre chapa perforada): degradé navy desde el lado del texto (93 % → 0 antes de la mano) y otro suave abajo, en capas aparte (10/11).

## 3 · Antes de reutilizar algo (30/11)

- El cartel **«No utilizados todavía» del Figma NO es confiable.** GOOGLE ADS `1624:2` (V1 a V6), DIFUSIÓN `1799:2` (D1 a D5), CARRUSEL CONTINUO `1836:2`, el perfil y la estructura del testimonio del 26/11 **ya están publicados**, igual que sus fotos.
- El Registro de Nexus arranca el 11/11 para Agencias y el IG pide login: no alcanza para verificar. **Preguntar a Diseño** o diseñar nuevo.

## 4 · Contenido y copy

- **La IA de Agencias se llama Pxi** (fuente: agencias.pxsol.com). Pxsol IA es la vertical de hoteles.
- **Pxi es un asistente INTERNO** de la agencia (carga servicios desde URL o PDF, importa tarifarios que se aprueban, crea reservas y tickets). El que responde al pasajero en la web y WhatsApp es el **chatbot del CRM** (bandeja única).
- **B2B** = tarifa opaca para agencias, reglas por agencia con login.
- **ARCA** (facturación directa) es del **módulo administrativo**, con costo aparte del básico web + motor. Mercado Pago con número de comercio propio de la agencia (validado en llamada del 27/11).
- No confirmados en llamadas (no se prometen): elegir borrador o confirmada, reglas por ubicación, portal para hoteles, checkout único hotel + excursión, Pxi en portugués, varias habitaciones, tarifario por %.
- **Precios:** no van en piezas sin confirmar.
- **Testimonios:** se pueden usar, pero **Comercial pide permiso a cada cliente** antes de publicar. Mientras tanto, anónimos. Los prospectos van siempre anonimizados.
- Copies con los criterios de copy de Marketing: beneficio antes que función, lenguaje del cliente, un mensaje por pieza, gancho en la primera línea.
- **Agencias manda contenido semanal** con los intereses de las agencias: pedirlo antes de diseñar el mes.

## 5 · Fuentes para el calendario

- **Llamadas de ventas de Agencias** en Nexus, **espacio `agencias`** (pasar `espacio:"agencias"` a `nexus_list_calls` / `nexus_get_call`). `extractedData` trae dolores, señales de riesgo y comentarios positivos con citas textuales: son los ganchos.
- **Tickets del equipo Agencias** (etiqueta `ag:…`): abiertos = lo que piden · cerrados recientes = piezas «Ahora podés…» · bugs repetidos = no mostrar.
- FAQ de agencias.pxsol.com.

## 6 · Programación

- **Agencias publica sólo en IG y FB** (sin LinkedIn, 11/11). ⚠️ El 06/11 se había dicho «IG + FB + LinkedIn siempre»: rige lo del 11/11.
- Horario de feed entre 11 y 13; stories a las 11:30. Copies con emojis.
- **Placa sola = PNG sin motion**; stories y carruseles con motion (motor `sistema-pxsol/herramientas/figma-motion-pro-agencias.js`).
- Si Nexus tira error al guardar una story, **revisar el Registro antes de reintentar** (el 25/11 salió 4 veces la misma story en IG por el error «.map»). Gotchas completos en `WORKFLOW-RRSS.md`.

## 7 · Links del CTA de demo (agencias.pxsol.com, 11/11)

- Agendador: https://www.pxsol.com/reuniones/demo-pxsol-agencias (en RRSS, cambiar las UTM).
- Formulario de la web: https://agencias.pxsol.com/#demo (el botón dice «Pedir una demo»).
- WhatsApp de un asesor: el número vigente lo da Comercial.
