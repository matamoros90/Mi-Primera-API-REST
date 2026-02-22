export class UndoRepository {
  constructor() {
    this.stack = [];
  }

  push(action) {
    this.stack.push(action);
    return action;
  }

  peek() {
    return this.stack.length > 0 ? this.stack[this.stack.length - 1] : null;
  }

  pop() {
    return this.stack.length > 0 ? this.stack.pop() : null;
  }

  list() {
    return [...this.stack].reverse();
  }
}
