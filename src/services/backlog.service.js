import { TaskModel } from "../models/task.model.js";
import { UndoActionModel } from "../models/undoAction.model.js";
import { HttpError } from "../utils/errors.js";

export class BacklogService {
  constructor(backlogRepository, undoRepository) {
    this.backlogRepository = backlogRepository;
    this.undoRepository = undoRepository;
  }

  createTask(payload) {
    const title = typeof payload?.title === "string" ? payload.title.trim() : "";
    const position = payload?.position === "head" ? "head" : "tail";

    if (!title) {
      throw new HttpError(400, 'Field "title" is required and must be a non-empty string.');
    }

    const task = new TaskModel({ title });
    this.backlogRepository.insert(task, position);

    this.undoRepository.push(
      new UndoActionModel({
        description: `Backlog create: ${task.id}`
      })
    );

    return task;
  }

  listTasks() {
    return this.backlogRepository.list();
  }

  getTaskById(taskId) {
    const task = this.backlogRepository.findById(taskId);
    if (!task) {
      throw new HttpError(404, `Task with id "${taskId}" was not found.`);
    }
    return task;
  }

  deleteTaskById(taskId) {
    const removedTask = this.backlogRepository.deleteById(taskId);
    if (!removedTask) {
      throw new HttpError(404, `Task with id "${taskId}" was not found.`);
    }

    this.undoRepository.push(
      new UndoActionModel({
        description: `Backlog delete: ${removedTask.id}`
      })
    );

    return removedTask;
  }
}
