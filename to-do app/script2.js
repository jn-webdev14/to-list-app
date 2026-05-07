function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");

  // Task text
  let span = document.createElement("span");
  span.innerText = task;

  // Mark complete on click
  span.onclick = function () {
    span.style.textDecoration = "line-through";
  };

  // Delete button
  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.style.marginLeft = "10px";

  delBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(delBtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}