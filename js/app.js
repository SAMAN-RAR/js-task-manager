const taskWrapper = document.querySelector(".task-wrapper");
const addTask = document.querySelector(".add-task");
const inputTask = document.querySelector(".add-task input");
const tasks = document.querySelector(".tasks ul");
const taskItems = document.querySelectorAll(".tasks ul li");
const filterTasks = document.querySelector(".tasks .search-tasks");
const clearTasks = document.querySelector(".tasks .clear-all-tasks");
const undoModal = document.querySelector(".undo-modal");
const removedItem = document.querySelector(".undo-modal .removed-item");
const undoTimer = document.querySelector(".undo-modal .loader .timer");
const undo = document.querySelector(".undo-modal .undo i");

//show if there is any data
if (localStorage.getItem("tasks")) {
  let tasksHtml = "";
  const tasksFromStorage = JSON.parse(localStorage.getItem("tasks"));
  tasksFromStorage.forEach((tasks) => {
    tasksHtml += `<li>${tasks}<i class="fa fa-times"></i></li>`;
  });

  tasks.innerHTML = tasksHtml;
}

//add tasks
addTask.addEventListener("submit", function (e) {
  e.preventDefault;
  if (inputTask.value.trim() === "") {
    alert("Please enter something");
  } else {
    let saveTasks = [];
    if (localStorage.getItem("tasks")) {
      saveTasks = JSON.parse(localStorage.getItem("tasks"));
      saveTasks.push(inputTask.value);
      localStorage.setItem("tasks", JSON.stringify(saveTasks));
    } else {
      saveTasks.push(inputTask.value);
      localStorage.setItem("tasks", JSON.stringify(saveTasks));
    }
    tasks.innerHTML = `<li>${inputTask.value}<i class="fa fa-times"></i></li>`;
    inputTask.value = "";
  }
});

//clear all tasks
clearTasks.addEventListener("click", function () {
  if (confirm("Are you sure you want to delete all the tasks")) {
    tasks.innerHTML = "";
    localStorage.removeItem("tasks");
  }
});

//delete a task

tasks.addEventListener("click", function (e) {
  const myTask = e.target.parentElement;
  console.log(myTask);
  const taskText = myTask.innerText;
  myTask.style.display = "none";

  removedItem.innerHTML = taskText;
  undoModal.style.display = "block";
  let myTimer = 3;

  const myInterval = setInterval(function () {
    myTimer--;
    console.log(myTimer);
    undoTimer.innerHTML = `00:0${myTimer}`;

    if (myTimer == 0) {
      console.log("done");
      clearInterval(myInterval);
      undoModal.style.display = "none";
      const tasksFromStorage = JSON.parse(localStorage.getItem("tasks"));
      const findIndex = tasksFromStorage.findIndex((task) => (task = taskText));
      const removedTask = tasksFromStorage.splice(findIndex, 1);
      localStorage.setItem("tasks", JSON.stringify(tasksFromStorage));
    }

    undo.addEventListener("click", function () {
      myTask.style.display = "flex";
      undoModal.style.display = "none";
      clearInterval(myInterval);
    });
  }, 1000);
});
