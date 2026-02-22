import { handleError, readJsonBody, sendJson, sendNoContent } from "../utils/http.js";

export class QueueController {
  constructor(queueService) {
    this.queueService = queueService;
  }

  async enqueue(req, res) {
    try {
      const body = await readJsonBody(req);
      const queueItem = this.queueService.enqueue(body);
      sendJson(res, 201, { data: queueItem });
    } catch (error) {
      handleError(res, error);
    }
  }

  peekNext(_req, res) {
    try {
      const queueItem = this.queueService.peekNext();
      sendJson(res, 200, { data: queueItem });
    } catch (error) {
      handleError(res, error);
    }
  }

  dequeue(_req, res) {
    try {
      this.queueService.dequeueNext();
      sendNoContent(res);
    } catch (error) {
      handleError(res, error);
    }
  }
}
