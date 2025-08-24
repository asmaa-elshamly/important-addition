document.getElementById("add-task").addEventListener("click", function() {
    let taskInput = document.getElementById("new-task");
    let taskText = taskInput.value.trim();

    if (taskText) {
        let li = document.createElement("li");

        li.innerHTML = `
            ${taskText} 
            <button class="delete-btn">Delete</button>
        `;

        document.getElementById("task-list").appendChild(li);
        taskInput.value = "";
        // add event
        li.addEventListener("click", function() {
            li.classList.toggle("completed");
        });

        // add delete event
        li.querySelector(".delete-btn").addEventListener("click", function(e) {
            e.stopPropagation(); // prevent
            li.remove();
        });
    }
});
