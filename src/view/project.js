import { renderTodo } from "./todo.js";

export function renderProject(project) {
  const project_view = document.createElement("main");

  const title = document.createElement("h3");
  title.textContent = project.name;
  project_view.appendChild(title);

  const description = document.createElement("p");
  description.textContent = project.description;
  project_view.appendChild(description);

  const project_container = document.createElement("div");

  for (const todo of project.todos) {
    project_container.appendChild(renderTodo(todo));
  }
  project_view.appendChild(project_container);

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
