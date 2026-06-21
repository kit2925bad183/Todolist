let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function updateStats(){

    let total = tasks.length;

    let completed =
    tasks.filter(task =>
        task.completed
    ).length;

    let pending =
    total - completed;

    document.getElementById("total").innerText =
    total;

    document.getElementById("completed").innerText =
    completed;

    document.getElementById("pending").innerText =
    pending;
}

function addTask(){

    let taskText =
    document.getElementById("taskInput")
    .value.trim();

    let category =
    document.getElementById("category")
    .value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskText,
        category: category,
        completed: false
    });

    document.getElementById("taskInput").value="";

    saveTasks();
    showTasks("all");
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    showTasks("all");
}

function editTask(index){

    let newTask =
    prompt(
        "Edit Task",
        tasks[index].text
    );

    if(newTask){
        tasks[index].text = newTask;
        saveTasks();
        showTasks("all");
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    showTasks("all");
}

function showTasks(filter){

    let container =
    document.getElementById(
        "taskContainer"
    );

    container.innerHTML = "";

    tasks.forEach((task,index)=>{

        if(filter==="active" &&
           task.completed)
           return;

        if(filter==="completed" &&
           !task.completed)
           return;

        let div =
        document.createElement("div");

        div.className = "task";

        div.innerHTML = `
        <div class="task-info">

            <h3
            class="${task.completed ? 'completed' : ''}"
            onclick="toggleTask(${index})">
            ${task.text}
            </h3>

            <p class="category">
            ${task.category}
            </p>

        </div>

        <div class="action-buttons">

            <button
            class="edit-btn"
            onclick="editTask(${index})">
            Edit
            </button>

            <button
            class="delete-btn"
            onclick="deleteTask(${index})">
            Delete
            </button>

        </div>
        `;

        container.appendChild(div);
    });

    updateStats();
}

showTasks("all");