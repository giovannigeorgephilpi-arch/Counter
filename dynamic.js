// const counter = document.getElementById("count_value");
// const incBtn = document.getElementById("increment");
// const decBtn = document.getElementById("decrement");
// const resetBtn = document.getElementById("reset");

// let number = 0;

// incBtn.addEventListener("click", () => {
//   number++;
//   counter.textContent = number;
// });

// decBtn.addEventListener("click", () => {
//   number--;
//   counter.textContent = number;
// });

// resetBtn.addEventListener("click", () => {
//   number = 0;
//   counter.textContent = number;
// });

const count_value = document.getElementById("value");
const incBtn = document.getElementById("increment");
const decBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");
const change_button = document.getElementById("Change_Colour");
let number = 0;

incBtn.addEventListener("click", () => {
  number++;
  count_value.textContent = number;
});

decBtn.addEventListener("click", function () {
  number--;
  count_value.textContent = number;
});

resetBtn.addEventListener("click", () => {
  number = 0;
  count_value.textContent = number;
});

function Flip_Colours() {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);

  let color = "rgb(" + red + "," + blue + "," + green + ")";
  document.getElementById("container").style.backgroundColor = color;
}

change_button.addEventListener("click", () => {
  Flip_Colours();
});
