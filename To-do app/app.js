document.addEventListener("DOMContentLoaded", () => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'))

    if (storedTasks) {
        storedTasks.forEach((task) => tasks.push(task))
        updateTaskList();
        updateStats();
    }
})

let tasks = [];
let confettiTriggered = false;

const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if (text) {
        tasks.push({ text: text, completed: false });
        taskInput.value = "";
        updateTaskList();
        updateStats();
        saveTasks();
    }
}

const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTaskList();
    updateStats();
    saveTasks();
}

const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTaskList();
    updateStats();
    saveTasks();
}

const editTask = (index) => {
    const taskInput = document.getElementById('taskInput')
    taskInput.value = tasks[index].text;

    tasks.splice(index, 1)
    updateTaskList();
    updateStats();
    saveTasks();
}

const updateStats = () => {
    const completedTasks = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;

    let progress = 0;
    if (totalTasks > 0) {
        progress = (completedTasks / totalTasks) * 100
    }

    const progressBar = document.getElementById('progress');

    progressBar.style.width = `${progress}%`

    document.getElementById('numbers').innerText = `${completedTasks} / ${totalTasks}`

    if ( (completedTasks === totalTasks) && totalTasks != 0 ) {
        if (!confettiTriggered) {
            blastConfetti();
            confettiTriggered = true;
        }

    } else {
        confettiTriggered = false;
    }
}

const updateTaskList = () => {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const listItem = document.createElement("li");

        listItem.innerHTML = `
            <div class="taskItem">
                <div class="task${task.completed ? ' completed' : ''}">
                    <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}/>
                    <p>${task.text}</p>
                </div>
                <div class="icons">
                    <img src="./img/edit.png" onClick="editTask(${index})"/>
                    <img src="./img/bin.png" onClick="deleteTask(${index})"/>
                </div>
            </div>
        `;

        listItem.addEventListener('change', () => toggleTaskComplete(index));
        taskList.append(listItem);
    });
}

document.getElementById('newTask').addEventListener('click', function (e) {

    e.preventDefault();

    addTask();
});

const blastConfetti = () => {
    const end = Date.now() + 15 * 1000;

    const colors = ["#bb0000", "#ffffff"];

    (function frame() {
        confetti({
            particleCount: 2,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors,
        });

        confetti({
            particleCount: 2,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors,
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })(); 
}