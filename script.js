let globalTasks = [];
const taskGrid = document.getElementById('taskGrid');
const addTaskButton = document.getElementById('addTaskButton');
const taskForm = document.getElementById('taskForm');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const statusSelect = document.getElementById('status');

document.addEventListener('DOMContentLoaded', async () => {
    globalTasks = await getTasksAPI();
    renderTasks(globalTasks);
});

addTaskButton.addEventListener('click', () => {
    taskForm.style.display = 'block';
    taskForm.dataset.editId = '';
    titleInput.value = '';
    descriptionInput.value = '';
    statusSelect.value = 'pending';
    addTaskButton.textContent = 'Add Task';
});

taskForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(taskForm);
    const taskData = {
        title: formData.get('title'),
        description: formData.get('description'),
        status: formData.get('status')
    };

    if (taskForm.dataset.editId) {
        await updateTaskAPI(taskForm.dataset.editId, taskData);
    } else {
        await createTaskAPI(taskData);
    }

    delete taskForm.dataset.editId;
    taskForm.reset();
    addTaskButton.textContent = 'Add Task';
    window.location.reload();
});

function renderTasks(tasks) {
    const tbody = taskGrid.querySelector('tbody');
    tbody.innerHTML = '';
    tasks.forEach(task => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${task.title}</td>
            <td>${task.description}</td>
            <td>${task.status}</td>
            <td>
                <button class="editButton" data-task-id="${task.id}">Edit</button>
                <button class="deleteButton" data-task-id="${task.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    const editButtons = document.querySelectorAll('.editButton');
    editButtons.forEach(button => {
        button.addEventListener('click', () => {
            const taskId = button.getAttribute('data-task-id');
            editTask(taskId);
        });
    });

    const deleteButtons = document.querySelectorAll('.deleteButton');
    deleteButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const taskId = button.getAttribute('data-task-id');
            await deleteTask(taskId);
        });
    });
}

function editTask(taskId) {
    taskForm.style.display = 'block';
    const task = globalTasks.find(t => t.id === parseInt(taskId));
    titleInput.value = task.title;
    descriptionInput.value = task.description;
    statusSelect.value = task.status;
    addTaskButton.textContent = 'Update';
    taskForm.dataset.editId = taskId;
}

async function deleteTask(taskId) {
    await deleteTaskAPI(taskId);
    window.location.reload();
}