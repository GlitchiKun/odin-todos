import { renderTodo } from "./todo.js";

export function renderProject(project) {
  const project_view = document.createElement("main");
  project_view.classList.add("project");

  const title = document.createElement("h3");
  title.textContent = project.name;
  project_view.appendChild(title);

  const description = document.createElement("p");
  description.textContent = project.description;
  project_view.appendChild(description);

  const todo_container = document.createElement("div");

  const container_title = document.createElement("h4");
  container_title.textContent = "Todos";

  const add_todo_button = document.createElement("button");
  add_todo_button.classList.add("add-todo-button");
  add_todo_button.addEventListener("click", (e) => {
    const dialog = document.getElementById("add-todo-dialog");
    dialog.showModal();
  });
  const button_icon = document.createElement("span");
  button_icon.classList.add("material-symbols-outlined");
  button_icon.textContent = "add";
  add_todo_button.appendChild(button_icon);
  container_title.appendChild(add_todo_button);
  todo_container.appendChild(container_title);

  for (const todo of project.todos) {
    todo_container.appendChild(renderTodo(todo));
  }
  project_view.appendChild(todo_container);

  project_view.dataset.projectId = project.id;

  return project_view;
}

export function renderProjectsList(projects) {
  const ul = document.createElement("ul");
  ul.classList.add("projects-list");

  for (const project of projects) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.classList.add("project-list-item");
    a.dataset.projectId = project.id;
    a.textContent = project.name;
    a.href = "";
    li.appendChild(a);
    ul.appendChild(li);
  }

  return ul;
}
