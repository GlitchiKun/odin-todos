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

  removeTodoByTodoId(id) {
    this.#todos = this.#todos.filter((t) => {
      t.id != id;
    });
  }
}
