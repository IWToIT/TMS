const root = document.getElementById("root");
const container = document.createElement("div");
container.className = "container";
root.appendChild(container);
container.insertAdjacentHTML(
  "beforeend",
  `
  <div class="header">
    <button class="Btn">Delete All</button>
    <button class="Btn">Delete Last</button>
    <input id="entrtodo" type="text" class="search" placeholder="Enter todo..." />
    <button class="Btn">Add</button>
  </div>
  `,
);
console.log(container);

container.insertAdjacentHTML(
  "beforeend",
  `
  <div class="options">
    <p class="text all">All:</p>
    <p class="text complete">Completed:</p>
    <button class="show Btn">Show all</button>
    <button class="complete Btn">Show completed</button>
    <input id="searchtodo" type="text" class="search" placeholder="Search..." />
  </div>
  `,
);

const todoList = document.createElement("div");
todoList.className = "todo-list";
container.appendChild(todoList);

function createTodo() {
  const fragment = document.createDocumentFragment();
  for (let i = 1; i <= 2; i++) {
    const todo = document.createElement("div");
    todo.className = "todo";
    todo.insertAdjacentHTML(
      "beforeend",
      `
        <button class="add Btn">&#10003</button>
        <input id="input" type="text" placeholder="Todo text" />
        <div class="todo-container">
          <button class="close Btn">X</button>
          <p class="date">Date</p>
        </div>
      `,
    );
    fragment.appendChild(todo);
  }
  return fragment;
}

todoList.appendChild(createTodo());
