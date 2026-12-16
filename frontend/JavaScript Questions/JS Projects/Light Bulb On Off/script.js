//script.js

const button = document.getElementById("button");
const toggle = document.getElementById("toggle");
const bulb = document.getElementById("light-bulb");

button.addEventListener("click", () => {
  bulb.classList.toggle("on");
  console.log(bulb.classList);

  toggle.innerText = bulb.classList.contains("on") ? "Off" : "On";
});
