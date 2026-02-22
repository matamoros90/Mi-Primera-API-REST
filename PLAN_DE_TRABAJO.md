# Plan de Trabajo - Mi Primera API REST (TaskFlow)

## Objetivo
Construir una API REST en memoria para manejar Lista Enlazada (backlog), Pila (undo) y Cola (processing queue), aplicando arquitectura por capas:

Controller -> Service -> Repository -> Model

## Alcance funcional
1. Backlog (Lista Enlazada)
- Crear tarea.
- Listar tareas.
- Buscar tarea por id.
- Eliminar tarea por id.

2. Undo (Pila)
- Registrar accion (push).
- Ver ultima accion (peek).
- Deshacer ultima accion (pop).

3. Queue (Cola)
- Encolar tarea (por taskId o por title).
- Ver siguiente (front/peek).
- Procesar siguiente (dequeue).

## Plan por fases
### Fase 1 - Estructura base
- Crear carpetas por capas.
- Definir modelos Task, UndoAction y QueueItem.

### Fase 2 - Persistencia en memoria
- Implementar repositorio de backlog con lista enlazada.
- Implementar repositorio de undo con stack.
- Implementar repositorio de queue con queue FIFO.

### Fase 3 - Logica de negocio
- Agregar validaciones de datos (title, ids, body JSON).
- Orquestar reglas de negocio en services.
- Registrar acciones de auditoria en undo.

### Fase 4 - Exposicion REST
- Implementar controllers delgados.
- Implementar rutas de endpoints minimos.
- Retornar codigos HTTP correctos (201, 200, 204, 400, 404).

### Fase 5 - Documentacion y cierre
- Redactar README con arquitectura, ejecucion, endpoints y cURL.
- Validar flujo completo con pruebas manuales.

## Criterios de calidad
- No hay acceso directo a repositorios desde controllers.
- Toda la logica vive en services y repositories.
- Manejo consistente de errores con mensajes claros.
- Proyecto facil de ejecutar y evaluar por docente.
