let tasks = [];

function addTask() {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !description) {
    alert("Please fill out both fields.");
    return;
  }

  const task = {
    id: Date.now(),
    title,
    description,
    completed: false,
    createdAt: new Date().toLocaleString(),
  };

  tasks.push(task);
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";

  displayTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  displayTasks();
}

function markAsComplete(id) {
  tasks = tasks.map(task => 
    task.id === id ? { ...task, completed: true, completedAt: new Date().toLocaleString() } : task
  );
  displayTasks();
}

function displayTasks() {
  const pendingContainer = document.getElementById("pending-tasks");
  const completedContainer = document.getElementById("completed-tasks");

  pendingContainer.innerHTML = "";
  completedContainer.innerHTML = "";

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";

    const content = document.createElement("div");
    content.innerHTML = `<span>${task.title}</span><br>${task.description}<br><small>${task.completed ? 'Completed on: ' + task.completedAt : 'Added on: ' + task.createdAt}</small>`;

    const btnContainer = document.createElement("div");
    btnContainer.className = "task-buttons";

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "X";
    delBtn.onclick = () => deleteTask(task.id);
    btnContainer.appendChild(delBtn);

    if (!task.completed) {
      const completeBtn = document.createElement("button");
      completeBtn.className = "complete-btn";
      completeBtn.textContent = "✓";
      completeBtn.onclick = () => markAsComplete(task.id);
      btnContainer.appendChild(completeBtn);
    }

    div.appendChild(content);
    div.appendChild(btnContainer);

    task.completed ? completedContainer.appendChild(div) : pendingContainer.appendChild(div);
  });
}
