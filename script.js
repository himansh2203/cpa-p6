// Example of Class, Arrow Function, let/const, Template Literals, and Destructuring

class TaskManager {
  constructor() {
    this.tasks = [];
  }

  addTask = (taskText) => {
    if (!taskText) return alert("Please enter a task!");
    const newTask = { id: Date.now(), text: taskText };
    this.tasks.push(newTask);
    this.renderTasks();
  };

  renderTasks = () => {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = this.tasks
      .map(({ id, text }) => `<li id="${id}">${text}</li>`)
      .join("");
  };
}

const taskManager = new TaskManager();
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  taskManager.addTask(taskText);
  taskInput.value = "";
});
