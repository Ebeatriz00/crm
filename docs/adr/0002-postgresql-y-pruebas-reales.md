# 0002 · PostgreSQL y pruebas de integración contra base real

**Estado:** aceptada

## Contexto
Se necesita una base gratuita en producción y pruebas que detecten errores reales de mapeo y consultas.

## Decisión
- PostgreSQL con EF Core, migraciones versionadas y nombres en `snake_case`.
- Las pruebas de integración levantan la API con `WebApplicationFactory` contra una base temporal única por clase de pruebas.
- En CI la base la provee un servicio de GitHub Actions.

## Consecuencias
- Las pruebas reflejan el comportamiento real del proveedor, sin bases en memoria.
- Ejecutarlas en local requiere un PostgreSQL disponible.
