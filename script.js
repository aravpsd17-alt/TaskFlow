
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const progress = document.getElementById("progress");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const taskName = document.createElement("span");
        taskName.textContent = task.name;

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        li.append(taskName, completeButton, deleteButton);
        taskList.appendChild(li);
    });

    const completed = tasks.filter(task => task.completed).length;
    progress.textContent = `Completed: ${completed} / ${tasks.length}`;
}

function addTask() {
    const name = taskInput.value.trim();

    if (name === "") return;

    tasks.push({
        name: name,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

renderTasks();
