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

  addtask(task_description) {
    this.tasks.push(new Task(task_description));
  }
}

class Task {
  #id;
  constructor(task_description) {
    this.description = task_description;
    this.isDone = false;
  }

  get id() {
    return this.#id;
  }
}
