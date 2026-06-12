async function getTasksAPI() {
    const response = await fetch('http://localhost:8000/tasks');
    return await response.json();
}

async function createTaskAPI(taskData) {
    const response = await fetch('http://localhost:8000/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
    });
    return await response.json();
}

async function updateTaskAPI(taskId, taskData) {
    const response = await fetch(`http://localhost:8000/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
    });
    return await response.json();
}

async function deleteTaskAPI(taskId) {
    const response = await fetch(`http://localhost:8000/tasks/${taskId}`, {
        method: 'DELETE'
    });
}