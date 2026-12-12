import "./styles.css";
import { Todo } from "./model/todo.js";
import { renderTodo } from "./view/todo.js";
import { renderProject, renderProjectsList } from "./view/project.js";
import { Project } from "./model/project.js";

function main() {
  const projects = init_project();

  const project_li = document.querySelector(".projects-list");
  project_li.replaceWith(renderProjectsList(projects));

  const main = document.querySelector("main");
  main.replaceWith(renderProject(projects[0]));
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

  return [default_project, housekeeping_project];
}

main();
