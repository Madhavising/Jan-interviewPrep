const button = document.getElementById("button");
const text = document.querySelector("p");
const prevText = text.innerText;
const newText = "Text changed on click!";

const handleClick = () => {
  if (text.innerText != newText) {
    text.innerText = newText;
  } else {
    text.innerText = prevText;
  }
};
button.addEventListener("click", handleClick);
