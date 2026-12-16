const num = document.getElementById("number");
const button = document.getElementById("button");
button.addEventListener("click", () => {
  num.innerText = Number(num.innerText) + 1;
});
