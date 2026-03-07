const totalTask = document.getElementById("total-count");
//button
const closeCreateBtn = document.querySelector(".closeCreateBtn");
const deleteBtn = document.querySelectorAll(".deleteBtn");
const openCreateBtn = document.querySelector(".openCreateBtn");
const addBtn = document.querySelectorAll(".addBtn");
const closeTaskBtn = document.querySelector(".closeTaskBtn");
//input
const newTaskTitle = document.getElementById("newTask-input");
const addTaskTitle = document.getElementById("addTask-input");
//section
const taskList = document.querySelector(".taskList");
const taskSection = document.querySelector(".task");
const taskBox = document.querySelector(".taskBox");
const navHead = document.querySelector(".navigation");
const newSubTask = document.querySelector(".newSubTask");
const newTaskBox = document.querySelector(".newTaskBox");

// Create Open
openCreateBtn.addEventListener("click", () => {
  newTaskTitle.value = "";
  newTaskBox.classList.add("open");
  navHead.classList.add("blur");
  taskSection.classList.add("blur");
});

taskSection.addEventListener("click", (event) => {
  if (!event.target.classList.contains("addBtn")) return;

  addTaskTitle.value = "";

  newSubTask.classList.add("open");
  navHead.classList.add("blur");
  taskSection.classList.add("blur");

  const btn = event.target;
  const selectedTaskBox = btn.closest(".taskBox");
  const selectedTaskList = selectedTaskBox.querySelector(".taskList");

  // setTaskBox(selectedTaskBox);
  setTaskList(selectedTaskList);
});

//Create Close
closeCreateBtn.addEventListener("click", () => {
  let taskHeader = newTaskTitle.value;

  let template = `
    <div class="taskBox">
          <header class="taskBox-header">
            <h2 contenteditable="true">${taskHeader}</h2>
            <button class="deleteBtn" type="button">x</button>
          </header>
          <ul class="taskList">
          </ul>
          <button class="addBtn" type="button">Add New</button>
        </div>`;
  taskSection.insertAdjacentHTML("beforeend", template);
  updateTotalTask();

  navHead.classList.remove("blur");
  taskSection.classList.remove("blur");
  newTaskBox.classList.remove("open");
});

closeTaskBtn.addEventListener("click", (event) => {
  if (!event.target.classList.contains("closeTaskBtn")) return;

  const currentTaskList = getTaskList();
  let taskHeader = addTaskTitle.value;

  const template = `
    <li>
      <div class="taskRow">
        <span contenteditable="true">${taskHeader}</span>
        <input type="checkbox"/>
      </div>
    </li>
  `;

  currentTaskList.insertAdjacentHTML("beforeend", template);

  navHead.classList.remove("blur");
  taskSection.classList.remove("blur");
  newSubTask.classList.remove("open");
});

taskSection.addEventListener("click", (event) => {
  console.log("event deleted");
  if (!event.target.classList.contains("deleteBtn")) return;

  const task = event.target.parentElement.parentElement;
  task.remove();
  updateTotalTask();
});

//Update Total Task Count
function updateTotalTask() {
  totalTask.textContent = document.querySelectorAll("div.taskBox").length;
}

function getTaskList() {
  return this.currentTaskList;
}

function setTaskList(currentTaskList) {
  this.currentTaskList = currentTaskList;
}

// function getTaskBox() {
//   return this.currentTaskBox;
// }

// function setTaskBox(currentTaskBox) {
//   this.currentTaskBox = currentTaskBox;
// }
