const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Runs when you click Add task or press Enter.
taskForm.addEventListener("submit", function (event) {
    // Prevent the form from reloading the page.
    event.preventDefault();

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        taskInput.focus();
        return;
    }

    // Create a list item.
    const li = document.createElement("li");

    // Use a button so the task also works with a keyboard.
    const taskText = document.createElement("button");
    taskText.type = "button";
    taskText.className = "task-text";
    taskText.textContent = task;
    taskText.setAttribute("aria-pressed", "false");

    // Mark the task complete or incomplete.
    taskText.addEventListener("click", function () {
        const isCompleted = taskText.classList.toggle("completed");

        // Tell assistive technology whether the task is complete.
        taskText.setAttribute("aria-pressed", String(isCompleted));

        console.log("Task completed:", isCompleted);
    });

    // Create the Delete button.
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.setAttribute("aria-label", "Delete task: " + task);

    // Delete this task.
    deleteBtn.addEventListener("click", function () {
        li.remove();
        taskInput.focus();
    });

    // Put the task text and Delete button inside the list item.
    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    // Show the list item on the page.
    taskList.appendChild(li);

    // Clear the input and prepare for the next task.
    taskInput.value = "";
    taskInput.focus();
});