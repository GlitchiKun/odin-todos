export class Todo {
  #id;
  constructor(title, description, dueDate, priority) {
    this.#id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.tasks = [];
  }

  get id() {
    return this.#id;
  }

  addSubtask(description) {
    this.tasks.push(new Subtask(description));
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
