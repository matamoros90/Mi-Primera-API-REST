import { QueueItemModel } from "../models/queueItem.model.js";
import { UndoActionModel } from "../models/undoAction.model.js";
import { HttpError } from "../utils/errors.js";

export class QueueService {
  constructor(queueRepository, backlogRepository, undoRepository) {
    this.queueRepository = queueRepository;
    this.backlogRepository = backlogRepository;
    this.undoRepository = undoRepository;
  }

  enqueue(payload) {
    const hasTaskId = payload?.taskId !== undefined && payload?.taskId !== null;
    const normalizedTaskId = hasTaskId ? String(payload.taskId).trim() : "";
    const title = typeof payload?.title === "string" ? payload.title.trim() : "";

    let queueTitle = "";
    let queueTaskId = null;

    if (normalizedTaskId) {
      const task = this.backlogRepository.findById(normalizedTaskId);
      if (!task) {
        throw new HttpError(404, `Task with id "${normalizedTaskId}" was not found.`);
      }
      queueTitle = task.title;
      queueTaskId = task.id;
    } else if (title) {
      queueTitle = title;
    } else {
      throw new HttpError(400, 'Provide "taskId" (existing task) or "title" in body.');
    }

    const queueItem = new QueueItemModel({
      taskId: queueTaskId,
      title: queueTitle
    });

    this.queueRepository.enqueue(queueItem);

    this.undoRepository.push(
      new UndoActionModel({
        description: `Queue enqueue: ${queueItem.taskId ?? queueItem.title}`
      })
    );

    return queueItem;
  }

  peekNext() {
    const nextItem = this.queueRepository.peek();
    if (!nextItem) {
      throw new HttpError(404, "Queue is empty.");
    }
    return nextItem;
  }

  dequeueNext() {
    const item = this.queueRepository.dequeue();
    if (!item) {
      throw new HttpError(404, "Queue is empty.");
    }

    this.undoRepository.push(
      new UndoActionModel({
        description: `Queue dequeue: ${item.taskId ?? item.title}`
      })
    );

    return item;
  }
}
