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

  summary.style.color = todo.priority.color;

  details.appendChild(summary);

  details.appendChild(renderSubtask(todo));

  return details;
}

function renderSubtask(todo) {
  const subtasks_container = document.createElement("div");
  subtasks_container.classList.add("subtasks-container");

  todo.subtasks.forEach((subtask, i) => {
    const subtask_div = document.createElement("div");
    subtask_div.classList.add("subtask");

    const checkbox = document.createElement("input");
    checkbox.classList.add("subtask-checkbox");
    checkbox.type = "checkbox";
    checkbox.checked = subtask.isDone;
    checkbox.id = `${todo.id}-subtask-${i}`;
    subtask_div.appendChild(checkbox);

    //TODO à modifier, on ne peut pas cliquer sur le texte pour cocher la checkbox
    const label = document.createElement("label");
    label.classList.add("todo-description");
    label.htmlFor = `${todo.id}-subtask-${i}`;
    label.textContent = subtask.description;
    subtask_div.appendChild(label);

    subtasks_container.appendChild(subtask_div);
  });

  return subtasks_container;
}
