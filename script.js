let taskinput = document.getElementById("taskinput");
let addbtn = document.getElementById("addbtn");
let tasklist = document.getElementById("tasklist");

window.onload = loadTasks;

addbtn.addEventListener("click", addTask);

function addTask() {

    let task = taskinput.value.trim();

    if(task === ""){
        alert("Please enter a task.");
        return;
    }

    createTask(task);
    saveTask(task);

    taskinput.value = "";
}

function createTask(task){

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task";

    span.onclick = function(){
        span.classList.toggle("completed");
    };

    let del = document.createElement("button");
    del.innerHTML = "✖";
    del.className = "delete-btn";

    del.onclick = function(){

        li.remove();
        deleteTask(task);

    };

    li.appendChild(span);
    li.appendChild(del);

    tasklist.appendChild(li);
}

function saveTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function(task){
        createTask(task);
    });

}

function deleteTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(function(item){
        return item !== task;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

}