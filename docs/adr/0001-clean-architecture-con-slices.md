# 0001 · Clean Architecture con slices verticales

**Estado:** aceptada

## Contexto
Los demos deben mostrar una arquitectura mantenible sin ceremonia innecesaria.

## Decisión
- Cuatro proyectos: `Domain`, `Application`, `Infrastructure`, `Api`, con dependencias hacia el dominio.
- Cada caso de uso es un slice (`Request`, `Validator`, `Handler`) y se invoca directo desde el endpoint, sin mediador.
- `Application` usa `IAppDbContext` con `DbSet` de EF Core en vez de repositorios genéricos.
- Las interfaces existen solo en los límites que `Application` no puede conocer: persistencia, hashing y tokens.

## Consecuencias
- Menos indirección y menos código por caso de uso.
- `Application` depende de la abstracción de EF Core; cambiar de ORM implicaría tocar los handlers, un costo aceptado para estos demos.
