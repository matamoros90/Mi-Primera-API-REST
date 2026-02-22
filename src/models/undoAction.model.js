import { randomUUID } from "node:crypto";

export class UndoActionModel {
  constructor({ id = randomUUID(), description, createdAt = new Date().toISOString() }) {
    this.id = String(id);
    this.description = description;
    this.createdAt = createdAt;
  }
}
