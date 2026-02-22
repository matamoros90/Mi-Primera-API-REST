# Mi Primera API REST - TaskFlow API

## 1) Descripcion
TaskFlow API implementa tres estructuras en memoria y las expone por REST:
- Backlog: Lista enlazada para tareas.
- Undo: Pila para acciones.
- Queue: Cola FIFO para procesamiento.

La arquitectura aplica 4 capas obligatorias:
Controller -> Service -> Repository -> Model

## 2) Stack usado
- Node.js (v20+)
- API HTTP nativa de Node (sin framework externo)
- Persistencia 100% en memoria

## 3) Arquitectura por capas
- **Controller**: recibe request/response, parsea input y delega.
- **Service**: aplica reglas de negocio y validaciones.
- **Repository**: administra estructuras en memoria (lista/pila/cola).
- **Model**: define entidades (Task, UndoAction, QueueItem).

Regla aplicada: los controllers no leen/escriben estructuras directamente.

## 4) Estructura del proyecto
```text
src/
  app.js
  server.js
  controllers/
    backlog.controller.js
    undo.controller.js
    queue.controller.js
  services/
    backlog.service.js
    undo.service.js
    queue.service.js
  repositories/
    backlog.repository.js
    undo.repository.js
    queue.repository.js
  models/
    task.model.js
    undoAction.model.js
    queueItem.model.js
  utils/
    errors.js
    http.js
```

## 5) Como ejecutar
```bash
cd "/Users/marlonmatamoros/Documents/UMG/UMG 2026/PROGRAMACION III/TAREAS/Mi Primera API REST"
npm start
```

Servidor por defecto: `http://localhost:3000`

## 6) Endpoints implementados
### Backlog (Lista enlazada)
- `POST /backlog/tasks` -> crear tarea (201)
- `GET /backlog/tasks` -> listar tareas (200)
- `GET /backlog/tasks/{id}` -> obtener tarea por id (200 / 404)
- `DELETE /backlog/tasks/{id}` -> eliminar tarea (204 / 404)

### Undo (Pila)
- `POST /undo` -> push accion (201)
- `GET /undo/peek` -> ver ultima accion (200 / 404)
- `DELETE /undo` -> pop accion (204 / 404)

### Queue (Cola)
- `POST /queue` -> enqueue (por `taskId` o por `title`) (201 / 400 / 404)
- `GET /queue/next` -> ver siguiente (200 / 404)
- `DELETE /queue` -> dequeue (204 / 404)

## 7) Probar con cURL
### 7.1 Crear tarea en backlog
```bash
curl -i -X POST http://localhost:3000/backlog/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Aprender colas"}'
```

### 7.2 Listar backlog
```bash
curl -i http://localhost:3000/backlog/tasks
```

### 7.3 Obtener tarea por id
```bash
curl -i http://localhost:3000/backlog/tasks/<TASK_ID>
```

### 7.4 Eliminar tarea por id
```bash
curl -i -X DELETE http://localhost:3000/backlog/tasks/<TASK_ID>
```

### 7.5 Registrar accion en undo
```bash
curl -i -X POST http://localhost:3000/undo \
  -H "Content-Type: application/json" \
  -d '{"description":"Se creo la tarea X"}'
```

### 7.6 Ver ultima accion (undo peek)
```bash
curl -i http://localhost:3000/undo/peek
```

### 7.7 Pop de undo
```bash
curl -i -X DELETE http://localhost:3000/undo
```

### 7.8 Encolar por taskId
```bash
curl -i -X POST http://localhost:3000/queue \
  -H "Content-Type: application/json" \
  -d '{"taskId":"<TASK_ID>"}'
```

### 7.9 Encolar por payload (sin taskId)
```bash
curl -i -X POST http://localhost:3000/queue \
  -H "Content-Type: application/json" \
  -d '{"title":"Tarea ad-hoc"}'
```

### 7.10 Ver siguiente en cola
```bash
curl -i http://localhost:3000/queue/next
```

### 7.11 Procesar siguiente (dequeue)
```bash
curl -i -X DELETE http://localhost:3000/queue
```

## 8) Status codes y errores
- `201`: recursos creados (`POST`).
- `200`: consultas (`GET`).
- `204`: eliminaciones/procesamiento sin body (`DELETE`).
- `400`: body invalido o faltan campos requeridos.
- `404`: id o recurso no encontrado.

## 9) Decision tecnica importante
En backlog, la insercion por defecto es al final (`tail`) para preservar orden de llegada. Opcionalmente, en `POST /backlog/tasks` se puede enviar `position: "head"` para insertar al inicio y dejarlo documentado.

## 10) Entrega
La entrega al curso debe ser **solo el link del repositorio Git**, con este README incluido.
