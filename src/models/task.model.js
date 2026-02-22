import { randomUUID } from "node:crypto";

export class TaskModel {
  constructor({ id = randomUUID(), title, createdAt = new Date().toISOString() }) {
    this.id = String(id);
    this.title = title;
    this.createdAt = createdAt;
  }
}
