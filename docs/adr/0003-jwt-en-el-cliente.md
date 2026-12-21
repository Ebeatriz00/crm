# 0003 · JWT de corta duración guardado en el cliente

**Estado:** aceptada

## Contexto
El frontend y la API viven en subdominios distintos y el demo debe funcionar sin infraestructura extra.

## Decisión
- La API emite un JWT firmado (HS256) de 60 minutos con el rol del usuario.
- El SPA lo guarda en `localStorage` y lo envía como `Bearer`.

## Consecuencias
- Implementación simple y sin estado en el servidor.
- Más expuesto a XSS que una cookie `HttpOnly`; para un sistema productivo se usaría cookie `HttpOnly` con refresh token.
