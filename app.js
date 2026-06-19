const inputBox = document.getElementById("input-box");
const btn = document.querySelector(".btn");
const listContainer = document.getElementById("list-container");

btn.addEventListener("click", () => {
  addTask();
});

inputBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = inputBox.value.trim();

  if (taskText === "") {
    alert("You must write something!");
  } else {
    let li = document.createElement("li");
    li.textContent = taskText;
    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
    inputBox.value = "";
  }
}

listContainer.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("checked");
  } else if (event.target.tagName === "SPAN") {
    event.target.parentElement.remove();
  } else {
    return;
  }
});
