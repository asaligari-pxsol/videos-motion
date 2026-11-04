# Capturar el PMS sin datos reales

`anon.js` se ejecuta **dentro de cada pantalla del PMS, antes de sacar la captura**. Recorre también las páginas incrustadas (iframes) y los widgets (shadow DOM), y deja un vigía que repite los cambios si la pantalla se redibuja.

## Qué hace

- **Hotel:** el de la cuenta pasa a ser «Hotel Los Álamos» en «Valle Escondido».
- **Lugares:** calles, plazas y parques reales pasan a ser genéricos.
- **Personas:** en las tablas, las columnas de personas (nombre, apellido, huésped, email, teléfono, documento) se reemplazan enteras. En el resto de la pantalla, cambia los nombres de pila conocidos.
- **Números:** mezcla mails, teléfonos, documentos, importes y números largos.
- **Otros hoteles:** los nombres de hoteles de terceros (por ejemplo, la competencia) pasan a ser ficticios.
- **Marcas:** saca Pxsol, Channex y Tripadvisor, y esconde los logos del hotel real y de Pxsol.
- **Modo estricto** (`window.__ANON_ESTRICTO = true` antes de correrlo): reemplaza todo texto con forma de nombre de persona, como en los planos, las llaves o la bandeja.

## Cómo se usa

Con Playwright conectado a un Chrome donde la persona inició sesión ella misma (nunca se guarda una contraseña), se ejecuta en cada frame:

```js
for (const f of page.frames()) await f.evaluate(ANON_JS);
```

## Siempre, antes de usar o subir

1. Revisar la captura con zoom: plano de ocupación, bandeja, llaves, set competitivo y montos.
2. Buscar en el texto de la pantalla: `pxsol|internacional|mendoza|channex|tripadvisor`. Tiene que dar 0.
3. Nunca subir el HTML de una captura ni el mapa del menú: traen datos reales y accesos.
