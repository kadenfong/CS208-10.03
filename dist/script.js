document.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() {
    // When you click the Add button
    document.getElementById("addBtn").addEventListener("click", addBtnClick);

    // Lets you press Enter instead of clicking Add
    document.getElementById("taskInput").addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
      addBtnClick();
    }
});

  // make existing × buttons work too
    const buttons = document.querySelectorAll(".done-btn");
    buttons.forEach(btn => {
    btn.addEventListener("click", removeTask);
    });
}

function addBtnClick() {
    const input = document.getElementById("taskInput");

    // Grab what the user typed
    const text = input.value.trim();

    // Don’t add empty stuff
    if (text === "") return;

    // Actually add the task
    addTask(text);

    // Clear the input box after adding
    input.value = "";

    // Put cursor back so user can keep typing
    input.focus();
}

function addTask(taskText) {
    // Make a new list item
    const li = document.createElement("li");

    // Fill it with the task + a remove button
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="done-btn">×</button>
    `;

    // Grab the list
    const ol = document.querySelector("#taskList");

    // Add the new task to the bottom
    ol.appendChild(li);

    // Grab all the remove buttons
    const buttons = document.querySelectorAll(".done-btn");

    // Get the newest one we just added
    const lastBtn = buttons[buttons.length - 1];

    // Clicking it removes the task
    lastBtn.addEventListener("click", removeTask);
}

function removeTask(event) {
    // Get the list item the button belongs to
    const li = event.target.parentNode;

    // Grab the whole list
    const ol = li.parentNode;

    // Remove that task
    ol.removeChild(li);
}