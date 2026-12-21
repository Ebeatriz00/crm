# 0004 · Importación de Excel con validación previa y "todo o nada"

**Estado:** aceptada

## Contexto
Los equipos comerciales cargan oportunidades desde hojas de cálculo armadas a mano. Una importación parcial deja datos a medias y obliga a buscar qué filas faltaron.

## Decisión
- El mismo endpoint sirve para simular (`dryRun=true`, la opción por defecto) y para importar.
- Se valida todo el archivo antes de escribir y se devuelven todos los errores con su fila y columna, no solo el primero.
- Si hay un error, no se importa nada. Si no hay ninguno, se guarda todo en una sola transacción.
- Leer el archivo es tarea de Infrastructure (`ISpreadsheet` con ClosedXML) y lo entrega como texto. Interpretar cada celda es tarea de Application (`ImportRowParser`).
- Límites: 2 MB y 500 filas, para que la validación entre en una sola petición.

## Consecuencias
- La persona corrige el archivo una vez y vuelve a subirlo; nunca hay que limpiar datos a medias.
- Cambiar de librería de Excel no toca las reglas de validación.
- Si se necesitan archivos grandes, convendría procesarlos en segundo plano con un estado de importación.
