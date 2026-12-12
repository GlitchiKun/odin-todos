export function renderTodo(todo) {
  const details = document.createElement("details");
  details.classList.add("todo");

  const summary = document.createElement("summary");

  const title = document.createElement("strong");
  title.classList.add("todo-title");
  title.textContent = todo.title;
  summary.appendChild(title);

  const dueDate = document.createElement("span");
  dueDate.classList.add("todo-dueDate");
  dueDate.textContent = todo.dueDate;
  summary.appendChild(dueDate);

  const optionButton = document.createElement("button");
  optionButton.textContent = "..."; //TODO changer
  summary.appendChild(optionButton);

  details.appendChild(summary);

  for (const task of todo.subtasks) {
    details.appendChild(renderTask(task));
  }

  return details;
}

function renderTask(task) {
  const div = document.createElement("div");
  div.classList.add("task");

  const done_checkbox = document.createElement("input");
  done_checkbox.type = "checkbox";
  done_checkbox.checked = task.isDone;
  div.appendChild(done_checkbox);

  const description = document.createElement("span");
  description.classList.add("todo-description");
  description.textContent = task.description;
  div.appendChild(description);

  return div;
}
