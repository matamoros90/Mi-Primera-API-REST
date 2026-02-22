export class QueueRepository {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
    return item;
  }

  peek() {
    return this.items.length > 0 ? this.items[0] : null;
  }

  dequeue() {
    return this.items.length > 0 ? this.items.shift() : null;
  }

  list() {
    return [...this.items];
  }
}
