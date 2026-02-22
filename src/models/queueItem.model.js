import { randomUUID } from "node:crypto";

export class QueueItemModel {
  constructor({
    id = randomUUID(),
    taskId = null,
    title,
    enqueuedAt = new Date().toISOString()
  }) {
    this.id = String(id);
    this.taskId = taskId ? String(taskId) : null;
    this.title = title;
    this.enqueuedAt = enqueuedAt;
  }
}
