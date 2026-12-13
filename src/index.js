import "./styles.css";
import { Priority, Todo } from "./model/todo.js";
import { renderTodo } from "./view/todo.js";
import { renderProject, renderProjectsList } from "./view/project.js";
import { Project, Projects } from "./model/project.js";

function main() {
  const projects = init_projects();

  refreshProjectList(projects);

  showProject(projects.at(0));

  handleProjectCreation(projects);
  handleTodoCreation(projects);
}

function init_projects() {
  const default_project = new Project("Default", "The default project");
  const housekeeping_project = new Project(
    "House keeping",
    "All stuff related to the house keeping",
  );

  const todo1 = new Todo(
    "Add buttons",
    "Add buttons to this app",
    "asap",
    Priority.fromLevel("high"),
  );

  default_project.addTodo(todo1);

  const todo2 = new Todo(
    "Vaiselle",
    "Faire la vaiselle",
    "demain",
    Priority.fromLevel("high"),
  );
  todo1.addSubtask("Acheter du liquide vaiselle");
  const todo3 = new Todo(
    "Lessive",
    "Faire la Lessive",
    "bientot",
    Priority.fromLevel("high"),
  );

  housekeeping_project.addTodo(todo2);
  housekeeping_project.addTodo(todo3);

  return new Projects(default_project, housekeeping_project);
}

function refreshProjectList(projects) {
  const project_ul = document.querySelector(".projects-list");
  project_ul.replaceWith(renderProjectsList(projects));
  handleProjectSelection(projects);
}

function showProject(project) {
  const main = document.querySelector("main");
  main.replaceWith(renderProject(project));
}

function handleProjectSelection(projects) {
  for (const project_a of document.querySelectorAll(".projects-list a")) {
    project_a.addEventListener("click", (e) => {
      e.preventDefault();
      showProject(projects.getProjectById(project_a.dataset.projectId));
    });
  }
}

function handleProjectCreation(projects) {
  const project_creation_form = document.querySelector(
    "#add-project-dialog > form",
  );
  project_creation_form.addEventListener("submit", (e) => {
    const data = new FormData(e.target);

    projects.addProject(
      new Project(data.get("project-name"), data.get("project-description")),
    );

    project_creation_form.reset();
    refreshProjectList(projects);
  });
}

function handleTodoCreation(projects) {
  const todo_creation_form = document.querySelector("#add-todo-dialog > form");

  todo_creation_form.addEventListener("submit", (e) => {
    const project = projects.getProjectById(
      document.querySelector("main").dataset.projectId,
    );
    const data = new FormData(e.target);

    project.addTodo(
      new Todo(
        data.get("todo-name"),
        data.get("todo-description"),
        data.get("todo-due-date"),
        Priority.fromLevel(data.get("todo-priority")),
      ),
    );
    todo_creation_form.reset();
    showProject(project);
  });
}

main();
