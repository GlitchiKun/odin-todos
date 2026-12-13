export class Todo {
  #id;
  constructor(title, description, dueDate, priority) {
    this.#id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.subtasks = [];
    this.isDone = false;
  }

  get id() {
    return this.#id;
  }

  addSubtask(description) {
    this.subtasks.push(new Subtask(description));
  }
}

export class Priority {
  static LOW = new Priority("low", "green");
  static NORMAL = new Priority("normal", "blue");
  static HIGH = new Priority("high", "red");

  constructor(level, color) {
    this.level = level;
    this.color = color;
    Object.freeze(this);
  }

  static values() {
    return [Priority.LOW, Priority.NORMAL, Priority.HIGH];
  }

  static fromLevel(level) {
    return Priority.values().find((p) => p.level === level);
  }
}

class Subtask {
  #id;
  constructor(description) {
    this.description = description;
    this.isDone = false;
  }

  get id() {
    return this.#id;
  }
}
