import "./styles.css";
import { Todo } from "./model/todo.js";
import { renderTodo } from "./view/todo.js";

const test_todo1 = new Todo("Vaiselle", "Faire la vaiselle", "demain", "eleve");
test_todo1.addtask("Acheter du liquide vaiselle");
const test_todo2 = new Todo("Lessive", "Faire la Lessive", "bientot", "eleve");

const body = document.querySelector("body");
body.appendChild(renderTodo(test_todo1));
body.appendChild(renderTodo(test_todo2));
