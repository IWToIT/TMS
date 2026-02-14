const root = document.getElementById("root");
const container = document.createElement("div");
const containerInfo = document.createElement("div");
const todoList = document.createElement("ul");

container.className = "todo__options";
containerInfo.className = "todo__info";
container.insertAdjacentHTML(
  "beforeend",
  `
      <button class="button__delete-all button is-visible" type="button">Delete all</button>
        <button class="button__delete-last button" type="button">Delete last</button>
        <form class="todo__form-add">
          <div class="todo__field field">
            <label class="field__label" for="add-todo"> Enter todo... </label>
            <input
              id="add-todo"
              class="field__input"
              placeholder=" "
              autocomplete="off"
            />
          </div>
        </form>
        <button class="button__add button" type="submit">Add</button>
  `,
);
root.appendChild(container);

containerInfo.insertAdjacentHTML(
  "beforeend",
  `
        <div class="todo__all-tasks">All:<span class="all-tasks">0</span></div>
        <div class="todo__complited-tasks">Complited:<span class="complited-tasks">0</span></div>
        <button class="button__show-all button" type="button">Show all</button>
        <button class="button__show-complited button" type="button">
          Show complited
        </button>
        <form class="todo__form-search">
          <div class="todo__field field">
            <label class="field__label" for="search-todo">Search...</label>
            <input
              id="search-todo"
              class="field__input"
              placeholder=" "
              autocomplete="off"
              type="search"
            />
          </div>
        </form>
  `,
);
root.appendChild(containerInfo);

todoList.className = "todo-list";
root.appendChild(todoList);

const emptyMessage = document.createElement("div");
emptyMessage.className = "todo__empty-message";
root.appendChild(emptyMessage);

const deleteAllButton = document.querySelector(".button__delete-all");
const deleteLastButton = document.querySelector(".button__delete-last");
const addTodoButton = document.querySelector(".button__add");
const showAllButton = document.querySelector(".button__show-all");
const showComplitedButton = document.querySelector(".button__show-complited");

const newTaskForm = document.querySelector(".todo__form-add");
const newTaskInput = document.getElementById("add-todo");
const searchTaskForm = document.querySelector(".todo__form-search");
const searchTaskInput = document.getElementById("search-todo");

const list = document.querySelector(".todo-list");
const itemLabel = document.querySelector(".todo-item__label");

const allTasks = document.querySelector(".all-tasks");
const complitedTasks = document.querySelector(".complited-tasks");

function createTodo() {
  const items = state.filteredItems ?? state.items;

  todoList.innerHTML = "";

  items.forEach(({ id, title, isChecked, currentDate }) => {
    todoList.insertAdjacentHTML(
      "beforeend",
      `
        <li class="todo__item todo-item">
          <input 
            class="todo-item__checkbox"
            id="${id}"
            type="checkbox"
            ${isChecked ? "checked" : ""}
          />
          <label 
            class="todo-item__label"
            for="${id}"
          >
            ${title} 
          </label>
          <div class="todo-item__container">
            <button
              class="container__delete-button"
              type="button"
              aria-label="Delete"
              title="Delete"
            >
              <svg
                viewBox="0 0 1024 1024"
                fill="#000000"
                class="icon"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <path
                    d="M512 897.6c-108 0-209.6-42.4-285.6-118.4-76-76-118.4-177.6-118.4-285.6 0-108 42.4-209.6 118.4-285.6 76-76 177.6-118.4 285.6-118.4 108 0 209.6 42.4 285.6 118.4 157.6 157.6 157.6 413.6 0 571.2-76 76-177.6 118.4-285.6 118.4z m0-760c-95.2 0-184.8 36.8-252 104-67.2 67.2-104 156.8-104 252s36.8 184.8 104 252c67.2 67.2 156.8 104 252 104 95.2 0 184.8-36.8 252-104 139.2-139.2 139.2-364.8 0-504-67.2-67.2-156.8-104-252-104z"
                    fill=""
                  ></path>
                  <path
                    d="M707.872 329.392L348.096 689.16l-31.68-31.68 359.776-359.768z"
                    fill=""
                  ></path>
                  <path d="M328 340.8l32-31.2 348 348-32 32z" fill=""></path>
                </g>
              </svg>
            </button>
            <p class="container__date">Date:<span>${currentDate}</span></p>
          </div>
        </li>
      `,
    );
  });

  allTasks.textContent = state.items.length;
  checkedTodos();

  const isEmptyFilteredItems = state.filteredItems?.length === 0;
  const isEmptyItems = state.items.length === 0;

  emptyMessage.textContent = isEmptyFilteredItems
    ? "Tasks not found"
    : isEmptyItems
      ? "There are no tasks yet"
      : "";
}

let localStorageKey = "todo-items";

const state = {
  items: getItemsFromLocalStorage(),
  filteredItems: null,
  searchQuery: "",
};

const stateClasses = {
  isVisible: "is-visible",
  isDisappearing: "is-disappearing",
};

function getItemsFromLocalStorage() {
  const rawData = localStorage.getItem(localStorageKey);

  if (!rawData) {
    return [];
  }

  try {
    const parsedData = JSON.parse(rawData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch {
    console.error("Todo not found");

    return [];
  }
}

function saveItemsToLocalStorage() {
  localStorage.setItem(localStorageKey, JSON.stringify(state.items));
}

function showFilteredItems() {
  const filteredItems = state.filteredItems ?? state.items;
}

function addTodo(title) {
  state.items.push({
    id: crypto?.randomUUID() ?? Date.now().toString(),
    title,
    isChecked: false,
    currentDate: new Date().toLocaleDateString(),
  });
  saveItemsToLocalStorage();
  createTodo();
}

function deleteTodo(id) {
  state.items = state.items.filter((item) => item.id !== id);
  saveItemsToLocalStorage();
  createTodo();
}

function checkedTodos() {
  complitedTasks.textContent = state.items.filter(
    (item) => item.isChecked,
  ).length;
}

function toggleCheckbox(id) {
  state.items = state.items.map((item) => {
    if (item.id === id) {
      return {
        ...item,
        isChecked: !item.isChecked,
      };
    }

    return item;
  });
}

function filterItems() {
  const queryFormatted = state.searchQuery.toLowerCase();

  state.filteredItems = state.items.filter(({ title }) => {
    const titleFormatted = title.toLowerCase();

    return titleFormatted.includes(queryFormatted);
  });

  createTodo();
}

function clearFilter() {
  state.filteredItems = null;
  state.searchQuery = "";
  createTodo();
}

const onNewTaskFormSubmit = (event) => {
  event.preventDefault();
  const newTodoTitle = newTaskInput.value;

  if (newTodoTitle.trim().length > 0) {
    addTodo(newTodoTitle);
    clearFilter();
    newTaskInput.value = "";
    newTaskInput.focus();
  }
};

const onSearchTaskFormSubmit = (event) => {
  event.preventDefault();
};

const onSearchTaskInputChange = ({ target }) => {
  const value = target.value.trim();

  if (value.length > 0) {
    ((state.searchQuery = value), filterItems());
  } else {
    clearFilter();
  }
};

const onDeleteAllButtonClick = () => {
  const isConfirmed = confirm("Вы уверены что хотите удалить все задачи?");

  if (isConfirmed && state.items.length > 0) {
    state.items = [];
    saveItemsToLocalStorage();
    createTodo();
  }
};

const onClick = ({ target }) => {
  const deleteButton = target.closest(".container__delete-button");
  if (deleteButton) {
    const itemElement = deleteButton.closest(".todo-item");
    const checkbox = itemElement.querySelector(".todo-item__checkbox");

    itemElement.classList.add(stateClasses.isDisappearing);

    setTimeout(() => {
      deleteTodo(checkbox.id);
    }, 400);
  }
};

const onChange = ({ target }) => {
  const checkedButton = target.closest(".todo-item__checkbox");
  if (checkedButton) {
    toggleCheckbox(target.id);
    checkedTodos();
  }
  saveItemsToLocalStorage();
};

newTaskForm.addEventListener("submit", onNewTaskFormSubmit);
searchTaskForm.addEventListener("submit", onSearchTaskFormSubmit);
searchTaskInput.addEventListener("input", onSearchTaskInputChange);
deleteAllButton.addEventListener("click", onDeleteAllButtonClick);
list.addEventListener("click", onClick);
list.addEventListener("change", onChange);

createTodo();
