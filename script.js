let tasks = [];
let currentPriority = 'High';

function setPrio(p, el) {
    currentPriority = p;
    document.querySelectorAll('.prio-tag').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
}

function addTask() {
    const input = document.getElementById('taskInput');
    if (!input.value) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    
    const task = {
        id: Date.now(),
        text: input.value,
        priority: currentPriority.toUpperCase(),
        time: time,
        completed: false
    };

    tasks.push(task);
    input.value = '';
    render();
}

function render() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';

    tasks.forEach(task => {
        const card = document.createElement('div');
        card.className = `task-card ${task.completed ? 'completed' : ''}`;
        card.innerHTML = `
            <div class="circle-check" onclick="toggleTask(${task.id})"></div>
            <div class="task-info">
                <h3>${task.text}</h3>
                <span class="badge">${task.priority}</span>
                <span class="timestamp">${task.time}</span>
            </div>
            <div class="actions">
                <button class="icon-btn">✎</button>
                <button class="icon-btn" onclick="deleteTask(${task.id})">🗑</button>
            </div>
        `;
        list.appendChild(card);
    });
    updateStats();
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    render();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    render();
}

function updateStats() {
    document.getElementById('total-count').innerText = tasks.length;
    document.getElementById('done-count').innerText = tasks.filter(t => t.completed).length;
    document.getElementById('pending-count').innerText = tasks.filter(t => !t.completed).length;
}

function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);
    render();
}