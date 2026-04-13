function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") {
    alert("Enter a task!");
    return;
  }

  let li = document.createElement("li");

  li.innerHTML = `
    <span onclick="completeTask(this)">${task}</span>
    <button onclick="deleteTask(this)">X</button>
  `;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

function deleteTask(btn) {
  btn.parentElement.remove();
}

function completeTask(task) {
  task.classList.toggle("completed");
}