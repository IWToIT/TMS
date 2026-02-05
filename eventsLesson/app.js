// const wrapper = document.getElementById("wrapper");
// console.log(wrapper);
// const wrapperInside = document.getElementById("wrapper-inside");
// console.log(wrapperInside);
// const button = document.getElementById("test-btn");

// wrapper.addEventListener("click", () => {
//   console.log("clicked wrap");
// });

// wrapperInside.addEventListener("click", (e) => {
//   e.stopPropagation();
//   console.log("clicked inside");
// });
// let count = 0;

// const removeListener = () => {
//   count++
//   console.log(count);
//   if (count === 5) {
//     button.removeEventListener("click", removeListener);
//   }
// };

// button.addEventListener("click", removeListener);

// const input = document.getElementById("input");
// let value = "";

// function handleInput(e) {
//   console.log(e.target.value)

//   if (e.target.value === "stop") {
//     input.removeEventListener("input", handleInput)
//   }
// }
// input.addEventListener("input", handleInput)

// const btnContent = document.getElementById("buttonToggleContent");
// const content = document.getElementById("content");

// content.style.display = "none";

// btnContent.addEventListener("click", () => {
//   if (content.style.display === "none") {
//     content.style.display = "block";
//   } else {
//     content.style.display = "none";
//   }
// });

// const container = document.getElementById("container");

// container.addEventListener("click", (e) => {
//   const targetEl = e.target
//   const paragraph = targetEl.closest(".message")
//   if(targetEl.textContent === "X") {
//     paragraph.style.display = "none";
//   }
// })

// LocalStorage

// вкладка application в дебаге по F12
// свойство это что хранит значение или функцию, метод - функция
// хороший стиль кода - заносить в кончтанты названия ключей

// const token = '1234567890Agcbb'
// const expires = new Date(Date.now() + 2 * 60 * 1000)

// document.cookie = `token=${token}; expires=${expires} Path=/index.html`

// const lsKey = 'TMS'
// const value = localStorage.getItem(lsKey)

// localStorage.removeItem(lsKey)
// sessionStorage.setItem(lsKey, 'TMS-test')
// localStorage.setItem(lsKey, 'TMS-test')
// localStorage.clear()

// const userName = prompt('Введите имя')
const container = document.getElementById("container");
// container.insertAdjacentHTML(
//   "beforebegin",
//   `<button id="button" class="show Btn">Submit</button>`,
// );
// container.insertAdjacentHTML(
//   "beforebegin",
//   `<input id="name" type="text" class="search" placeholder="Enter your name" />`,
// );
// const input = document.getElementById("name");
// const button = document.getElementById("button");

// button.addEventListener("click", () => {
//   if (input.value) {
//     localStorage.setItem("userName", input.value);
//   } else if (!input.value) {
//     alert("Введите имя");
//   }
// });

// if (localStorage.getItem("userName")) {
//   setTimeout(() => {
//     localStorage.clear()
//  }, 5000)
// }

// const userName = localStorage.getItem("userName");

// if (userName) {
//   ((input.style.display = "none"),
//     container.insertAdjacentHTML(
//       "beforebegin",
//       "<p>Hello, " + localStorage.getItem("userName") + "</p>",
//     ));
// }

// console.log(window);

container.insertAdjacentHTML(
  "beforebegin",
  `<textarea id="story" name="story" rows="5" cols="33">
It was a dark and stormy night...
</textarea>`,
);
const textarea = document.getElementById("story");
console.log(textarea.value)
let valueLS = localStorage.getItem("value");
textarea.value = valueLS;

textarea.addEventListener("input", (e) => {
  let value = e.target.value;
  console.log("Текущее значение:", value);
  setTimeout(() => {
    localStorage.setItem("value", value);
  }, 500);
});