import { handleError, readJsonBody, sendJson, sendNoContent } from "../utils/http.js";

export class BacklogController {
  constructor(backlogService) {
    this.backlogService = backlogService;
  }

  async createTask(req, res) {
    try {
      const body = await readJsonBody(req);
      const task = this.backlogService.createTask(body);
      sendJson(res, 201, { data: task });
    } catch (error) {
      handleError(res, error);
    }
  }

  listTasks(_req, res) {
    try {
      const tasks = this.backlogService.listTasks();
      sendJson(res, 200, {
        data: tasks,
        meta: { count: tasks.length }
      });
    } catch (error) {
      handleError(res, error);
    }
  }

  getTaskById(_req, res, taskId) {
    try {
      const task = this.backlogService.getTaskById(taskId);
      sendJson(res, 200, { data: task });
    } catch (error) {
      handleError(res, error);
    }
  }

  deleteTask(_req, res, taskId) {
    try {
      this.backlogService.deleteTaskById(taskId);
      sendNoContent(res);
    } catch (error) {
      handleError(res, error);
    }
  }
}
