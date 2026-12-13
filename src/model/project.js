export class Projects {
  #projects;
  constructor(...projects) {
    this.#projects = projects;
  }

  at(i) {
    return this.#projects.at(i);
  }

  [Symbol.iterator]() {
    return this.#projects[Symbol.iterator]();
  }

  getProjectById(id) {
    return this.#projects.find((project) => project.id == id);
  }

  addProject(project) {
    this.#projects.push(project);
  }

  removeProjectById(project_id) {
    this.#projects = this.#projects.filter((p) => p.id != project_id);
  }
}

export class Project {
  #id;
  #todos;
  constructor(name, description) {
    this.#id = crypto.randomUUID();
    this.#todos = [];
    this.name = name;
    this.description = description;
  }

  addTodo(todo) {
    this.#todos.push(todo);
  }

  get todos() {
    return this.#todos;
  }

  get id() {
    return this.#id;
  }

  getTodoById(id) {
    return this.#todos.find((todo) => todo.id == id);
  }

  removeTodoByTodoId(id) {
    this.#todos = this.#todos.filter((t) => t.id != id);
  }
}
