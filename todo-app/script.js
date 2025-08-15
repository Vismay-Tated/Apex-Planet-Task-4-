// DOM element references
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoDateInput = document.getElementById('todo-date');
const todoList = document.getElementById('todo-list');
const filterButtons = document.getElementById('filter-buttons');
const clearCompletedBtn = document.getElementById('clear-completed-btn');

// --- State Management ---
// Load tasks from local storage or initialize an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// --- Functions ---

/**
 * Saves the current tasks array to local storage.
 */
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

/**
 * Renders the tasks to the DOM based on the current filter.
 */
function renderTasks() {
    todoList.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        let message = "No tasks yet. Add one above!";
        if (currentFilter === 'active') message = "No active tasks. Great job!";
        if (currentFilter === 'completed') message = "No tasks completed yet.";
        todoList.innerHTML = `<p class="text-center text-gray-500 dark:text-gray-400">${message}</p>`;
    } else {
        filteredTasks.forEach(task => {
            const originalIndex = tasks.findIndex(t => t === task);

            const taskElement = document.createElement('div');
            taskElement.className = `task-item flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700`;

            const taskTextClass = task.completed ? 'completed' : '';
            const doneIcon = task.completed ? 'fa-check-square' : 'fa-square';
            const doneColor = task.completed ? 'text-green-500' : 'text-gray-400';

            taskElement.innerHTML = `
                <div class="flex items-center gap-4 flex-grow">
                    <button class="toggle-btn ${doneColor} hover:text-green-500 text-xl" data-index="${originalIndex}">
                        <i class="fas ${doneIcon}"></i>
                    </button>
                    <div class="flex flex-col">
                        <span class="${taskTextClass}">${task.text}</span>
                        ${task.date ? `<span class="text-xs text-gray-500 dark:text-gray-400">${new Date(task.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</span>` : ''}
                    </div>
                </div>
                <div class="flex items-center gap-3 ml-4">
                    <button class="edit-btn text-blue-500 hover:text-blue-700 transition duration-200" data-index="${originalIndex}">
                        <i class="fas fa-pencil-alt"></i>
                    </button>
                    <button class="delete-btn text-red-500 hover:text-red-700 transition duration-200" data-index="${originalIndex}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;

            todoList.appendChild(taskElement);
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === currentFilter);
    });

    const hasCompletedTasks = tasks.some(task => task.completed);
    clearCompletedBtn.style.display = hasCompletedTasks ? 'block' : 'none';
}

/**
 * Adds a new task to the list.
 */
function addTask(text, date) {
    tasks.push({ text: text, completed: false, date: date });
    saveTasks();
    renderTasks();
}

/**
 * Toggles the 'completed' status of a task.
 */
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

/**
 * Deletes a task from the list.
 */
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

/**
 * Handles the logic to edit a task.
 */
function editTask(index, taskTextElement) {
    const currentText = tasks[index].text;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.className = 'flex-grow bg-transparent focus:outline-none focus:ring-0 border-b-2 border-blue-500 text-gray-800 dark:text-gray-200';

    taskTextElement.replaceWith(input);
    input.focus();
    input.select();

    const saveEdit = () => {
        const newText = input.value.trim();
        if (newText && newText !== currentText) {
            tasks[index].text = newText;
            saveTasks();
        }
        renderTasks();
    };

    input.addEventListener('blur', saveEdit);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') input.blur();
        else if (e.key === 'Escape') renderTasks();
    });
}

/**
 * Removes all completed tasks from the list.
 */
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

// --- Event Listeners ---

todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const taskText = todoInput.value.trim();
    const taskDate = todoDateInput.value;
    if (taskText !== '') {
        addTask(taskText, taskDate);
        todoInput.value = '';
        todoDateInput.value = '';
        todoInput.focus();
    }
});

todoList.addEventListener('click', (event) => {
    const target = event.target;
    const taskElement = target.closest('[data-index]');
    if (!taskElement) return;

    const index = Number(taskElement.dataset.index);

    if (target.closest('.toggle-btn')) {
        toggleTask(index);
    } else if (target.closest('.delete-btn')) {
        deleteTask(index);
    } else if (target.closest('.edit-btn')) {
        const taskTextElement = taskElement.closest('.task-item').querySelector('.flex-col span:first-child');
        editTask(index, taskTextElement);
    }
});

filterButtons.addEventListener('click', (event) => {
    if (event.target.matches('.filter-btn')) {
        currentFilter = event.target.dataset.filter;
        renderTasks();
    }
});

clearCompletedBtn.addEventListener('click', clearCompleted);

// --- Initial Render ---
renderTasks();