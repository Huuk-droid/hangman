const input = document.getElementById("input");
const addButton = document.getElementById("add-button");
const todoLists = document.getElementById("todo-lists");

function addNewTask() {
  const inputValue = input.value;
  const todoList = document.createElement("div");
  todoList.innerHTML = `<div style="display:flex"><input type="checkbox"/> <div>${inputValue}</div></div> <button class="del">Delete</button>`;
  todoLists.appendChild(todoList);
  todoList.classList.add("todo-element");

  const delButton = todoList.querySelector(".del");

  delButton.addEventListener("click", function () {
    todoLists.removeChild(todoList);
  });

  input.value = "";
}

addButton.addEventListener("click", addNewTask);
