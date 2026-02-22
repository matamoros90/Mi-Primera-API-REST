class ListNode {
  constructor(task) {
    this.task = task;
    this.next = null;
  }
}

export class BacklogRepository {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
    this.byId = new Map();
  }

  insert(task, position = "tail") {
    const node = new ListNode(task);

    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else if (position === "head") {
      node.next = this.head;
      this.head = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }

    this.byId.set(task.id, node);
    this.length += 1;
    return task;
  }

  list() {
    const items = [];
    let current = this.head;

    while (current) {
      items.push(current.task);
      current = current.next;
    }

    return items;
  }

  findById(taskId) {
    const node = this.byId.get(String(taskId));
    return node ? node.task : null;
  }

  deleteById(taskId) {
    const id = String(taskId);

    if (!this.head) {
      return null;
    }

    if (this.head.task.id === id) {
      const removed = this.head;
      this.head = this.head.next;
      if (!this.head) {
        this.tail = null;
      }
      this.byId.delete(id);
      this.length -= 1;
      return removed.task;
    }

    let previous = this.head;
    let current = this.head.next;

    while (current) {
      if (current.task.id === id) {
        previous.next = current.next;
        if (this.tail === current) {
          this.tail = previous;
        }
        this.byId.delete(id);
        this.length -= 1;
        return current.task;
      }

      previous = current;
      current = current.next;
    }

    return null;
  }
}
