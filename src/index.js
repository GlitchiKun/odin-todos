import "./styles.css";
import { Todo } from "./model/todo.js";
import { renderTodo } from "./view/todo.js";
import { renderProject, renderProjectsList } from "./view/project.js";
import { Project, Projects } from "./model/project.js";

function main() {
  const projects = init_project();

  const project_ul = document.querySelector(".projects-list");
  project_ul.replaceWith(renderProjectsList(projects));

  const main = document.querySelector("main");
  main.replaceWith(renderProject(projects.at(0)));

  handleProjectSelection(projects);
}

function init_project() {
  const default_project = new Project("Default", "The default project");
  const housekeeping_project = new Project(
    "House keeping",
    "All stuff related to the house keeping",
  );

  const todo1 = new Todo(
    "Add buttons",
    "Add buttons to this app",
    "asap",
    "high",
  );

  default_project.addTodo(todo1);

  const todo2 = new Todo("Vaiselle", "Faire la vaiselle", "demain", "eleve");
  todo1.addSubtask("Acheter du liquide vaiselle");
  const todo3 = new Todo("Lessive", "Faire la Lessive", "bientot", "eleve");

  housekeeping_project.addTodo(todo2);
  housekeeping_project.addTodo(todo3);

  return new Projects(default_project, housekeeping_project);
}

function handleProjectSelection(projects) {
  for (const project_a of document.querySelectorAll(".projects-list a")) {
    project_a.addEventListener("click", (e) => {
      e.preventDefault();
      document
        .querySelector("main")
        .replaceWith(
          renderProject(projects.getProjectById(project_a.dataset.projectId)),
        );
    });
  }
}

main();
