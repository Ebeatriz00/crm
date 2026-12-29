# Nexo CRM · Pipeline comercial con importación desde Excel

Los vendedores registran oportunidades y las mueven por las etapas del pipeline, y la gerencia ve el pronóstico y los cierres del equipo. Las oportunidades también se cargan de forma masiva desde Excel, con una validación previa en la que no se importa nada hasta que todas las filas son correctas.

> Demo de portafolio con datos ficticios, construida desde cero.

**Demo:** https://crm.erika-fasanando.com · **API:** https://api-crm.erika-fasanando.com/scalar

| Usuario | Rol | Puede |
|---|---|---|
| `user@demo.com` | Vendedor | Ver y gestionar solo sus oportunidades |
| `approver@demo.com` | Gerente comercial | Ver todo el equipo e importar para cualquier vendedor |
| `admin@demo.com` | Administrador | Igual que gerente |

Contraseña: `Demo123!`

## Experiencia

![Horizonte del pipeline con las oportunidades por fecha de cierre y monto](docs/screenshots/horizon.png)

- **Horizonte:** cada burbuja es una oportunidad; su tamaño es el monto, su posición la fecha de cierre y su fila la etapa. Al arrastrarla cambian etapa y fecha, y el pronóstico muestra la diferencia antes de soltar.
- **Tablero:** las mismas oportunidades en columnas, con zonas para marcarlas como ganadas o perdidas. Todo se puede hacer también desde el panel de detalle, con teclado o en pantallas táctiles.
- **Vencidas:** las fechas de cierre pasadas se marcan y se filtran con un clic.
- **Importación:** al soltar el Excel se valida solo, y los errores aparecen en la celda que hay que corregir.
- **Buscador global** con `Ctrl K`.

<img src="docs/screenshots/deal-mobile.png" alt="Detalle de una oportunidad en el celular" width="280">

## Reglas de negocio

- **Etapas:** prospección (10 %), calificación (25 %), propuesta (50 %) y negociación (75 %). La oportunidad se mueve libremente entre etapas abiertas.
- No se pasa a **propuesta** sin monto. Solo se **gana** desde propuesta o negociación, y para **perder** hay que indicar el motivo. Una oportunidad cerrada ya no cambia.
- El pronóstico ponderado es la suma de cada monto por la probabilidad de su etapa.
- La empresa se identifica por su RUC: si ya existe se reutiliza, y si no, se crea.

## Importación desde Excel

1. `GET /api/imports/template` descarga la plantilla, generada con ClosedXML.
2. `POST /api/imports/opportunities?dryRun=true` valida el archivo fila por fila: RUC, monto con hasta 2 decimales, fecha, responsable existente, permisos y duplicados dentro del archivo. Devuelve los errores con su fila y columna.
3. `POST /api/imports/opportunities?dryRun=false` importa todo en una sola transacción, y solo si no hay errores.

La lectura del Excel queda detrás de `ISpreadsheet` en Infrastructure; las reglas de validación viven en Application y se prueban sin archivos (`ImportRowParserTests`). Ver [`docs/adr/0004-importacion-todo-o-nada.md`](docs/adr/0004-importacion-todo-o-nada.md).

## Arquitectura

```
backend/src
  Domain/          Account, Opportunity (etapas, probabilidad, ganar/perder)
  Application/     slices: Opportunities, Imports (parser + handler), Dashboard, AccountResolver
  Infrastructure/  EF Core + PostgreSQL, ClosedXmlSpreadsheet, seed
  Api/             Minimal APIs, subida multipart, ProblemDetails
```

## Ejecutar en local

```bash
docker compose up -d db
cd backend && dotnet run --project src/Api
cd frontend && cp .env.example .env && pnpm install && pnpm dev
```

## Pruebas

```bash
cd backend && dotnet test
cd frontend && pnpm test
```

- **Dominio:** transiciones de etapa, monto obligatorio en propuesta, cierre definitivo.
- **Aplicación:** parser de filas (formatos de número y fecha, errores por columna).
- **Integración** (PostgreSQL real): visibilidad por vendedor, flujo completo hasta ganar, dashboard, plantilla válida, importación bloqueada por errores, simulación y luego importación real, archivo que no es Excel → 422.
