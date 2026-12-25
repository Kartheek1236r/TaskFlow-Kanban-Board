
let tasks = [];
let nextId = 1;

const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskPriority = document.getElementById("taskPriority");

function renderTasks() {
    const columns = document.querySelectorAll(".column");

    columns.forEach(column => {
        const status = column.dataset.status;
        const taskList = column.querySelector(".task-list");
        const count = column.querySelector("h2 span");

        taskList.innerHTML = "";

        const filteredTasks = tasks.filter(
            task => task.status === status
        );

        count.textContent = filteredTasks.length;

        filteredTasks.forEach(task => {
            const card = document.createElement("div");
            card.className = "task-card";

            card.innerHTML = `
                <h3></h3>
                <p>Priority: ${task.priority}</p>
                <div class="task-buttons">
                    <button data-action="left" data-id="${task.id}">←</button>
                    <button data-action="right" data-id="${task.id}">→</button>
                    <button data-action="delete" data-id="${task.id}">Delete</button>
                </div>
            `;

            card.querySelector("h3").textContent = task.title;
            taskList.appendChild(card);
        });
    });
}

// Add Task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskTitle.value.trim();

    if (title === "") return;

    tasks.push({
        id: nextId++,
        title: title,
        priority: taskPriority.value,
        status: "todo"
    });

    taskForm.reset();
    renderTasks();
});

// Move and Delete Tasks
document.querySelector(".board").addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    const statuses = ["todo", "progress", "done"];
    const index = statuses.indexOf(task.status);

    if (action === "right" && index < 2) {
        task.status = statuses[index + 1];
    }

    if (action === "left" && index > 0) {
        task.status = statuses[index - 1];
    }

    if (action === "delete") {
        if (confirm("Are you sure you want to delete this task?")) {
            tasks = tasks.filter(item => item.id !== id);
        }
    }

    renderTasks();
});

renderTasks();
