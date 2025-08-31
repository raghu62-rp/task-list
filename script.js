const input = document.querySelector('input');
const addButton = document.querySelector('button');
const taskList = document.createElement('div'); // Container to hold all tasks
document.body.appendChild(taskList); // Append list to body or container

addButton.addEventListener('click', () => {
  const taskName = input.value.trim();
  if (taskName === "") {
    alert("Please enter a task");
    return;
  }
  const taskItem = document.createElement('div');
  taskItem.style.margin = "10px 0";
  taskItem.style.padding = "5px";
  taskItem.style.background = "#f7f7f7";
  taskItem.style.borderRadius = "5px";
  taskItem.style.display = "flex";
  taskItem.style.justifyContent = "space-between";
  taskItem.style.alignItems = "center";
  taskItem.style.maxWidth = "300px";
  const taskLabel = document.createElement('span');
  taskLabel.textContent = taskName;
  taskItem.appendChild(taskLabel);
  const deleteButton = document.createElement('button');
  deleteButton.textContent = "Delete";
  deleteButton.style.backgroundColor = "#dc3545";
  deleteButton.style.color = "white";
  deleteButton.style.border = "none";
  deleteButton.style.padding = "5px 10px";
  deleteButton.style.borderRadius = "5px";
  deleteButton.style.cursor = "pointer";
  deleteButton.addEventListener('click', () => {
    taskList.removeChild(taskItem);
  });

  taskItem.appendChild(deleteButton);
  taskList.appendChild(taskItem);
  input.value = "";
});
