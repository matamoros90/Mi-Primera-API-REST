import { BacklogController } from "./controllers/backlog.controller.js";
import { QueueController } from "./controllers/queue.controller.js";
import { UndoController } from "./controllers/undo.controller.js";
import { BacklogRepository } from "./repositories/backlog.repository.js";
import { QueueRepository } from "./repositories/queue.repository.js";
import { UndoRepository } from "./repositories/undo.repository.js";
import { BacklogService } from "./services/backlog.service.js";
import { QueueService } from "./services/queue.service.js";
import { UndoService } from "./services/undo.service.js";
import { sendJson } from "./utils/http.js";

const backlogRepository = new BacklogRepository();
const undoRepository = new UndoRepository();
const queueRepository = new QueueRepository();

const backlogService = new BacklogService(backlogRepository, undoRepository);
const undoService = new UndoService(undoRepository);
const queueService = new QueueService(queueRepository, backlogRepository, undoRepository);

const backlogController = new BacklogController(backlogService);
const undoController = new UndoController(undoService);
const queueController = new QueueController(queueService);

export async function app(req, res) {
  const requestUrl = new URL(req.url, "http://localhost");
  const { pathname } = requestUrl;
  const method = req.method;

  if (method === "GET" && pathname === "/") {
    return sendJson(res, 200, {
      name: "TaskFlow API",
      version: "1.0.0",
      docs: "See README.md for endpoint examples."
    });
  }

  if (method === "POST" && pathname === "/backlog/tasks") {
    return backlogController.createTask(req, res);
  }

  if (method === "GET" && pathname === "/backlog/tasks") {
    return backlogController.listTasks(req, res);
  }

  const backlogTaskMatch = pathname.match(/^\/backlog\/tasks\/([^/]+)$/);
  if (backlogTaskMatch) {
    const taskId = decodeURIComponent(backlogTaskMatch[1]);

    if (method === "GET") {
      return backlogController.getTaskById(req, res, taskId);
    }

    if (method === "DELETE") {
      return backlogController.deleteTask(req, res, taskId);
    }
  }

  if (method === "POST" && pathname === "/undo") {
    return undoController.pushAction(req, res);
  }

  if (method === "GET" && pathname === "/undo/peek") {
    return undoController.peekAction(req, res);
  }

  if (method === "DELETE" && pathname === "/undo") {
    return undoController.popAction(req, res);
  }

  if (method === "POST" && pathname === "/queue") {
    return queueController.enqueue(req, res);
  }

  if (method === "GET" && pathname === "/queue/next") {
    return queueController.peekNext(req, res);
  }

  if (method === "DELETE" && pathname === "/queue") {
    return queueController.dequeue(req, res);
  }

  return sendJson(res, 404, {
    error: `Route ${method} ${pathname} not found.`
  });
}
