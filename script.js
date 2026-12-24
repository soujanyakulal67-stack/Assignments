
// Get HTML elements using DOM
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Add Task Function
function addTask() {

    // Get input value
    const taskValue = taskInput.value.trim();

    // Prevent empty task
    if (taskValue === "") {
        alert("Please enter a task!");
        taskInput.focus();
        return;
    }

    // Create new list item
    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskValue;

    // Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "🗑";

    // Checkbox event to complete task
    checkbox.addEventListener("change", function () {

        li.classList.toggle(
            "completed-task",
            checkbox.checked
        );

        updateCounter();
    });

    // Delete button event
    deleteBtn.addEventListener("click", function () {

        li.remove();

        updateCounter();
    });

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add list item to task list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

    // Update task counter
    updateCounter();

    // Focus input field
    taskInput.focus();
}

// Update Total and Completed Tasks
function updateCounter() {

    // Get all task items
    const allTasks = taskList.querySelectorAll("li");

    // Get completed task items
    const completed = taskList.querySelectorAll(
        "input[type='checkbox']:checked"
    );

    // Display counts
    totalTasks.textContent = allTasks.length;
    completedTasks.textContent = completed.length;
}

// Add button click event
addBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});
