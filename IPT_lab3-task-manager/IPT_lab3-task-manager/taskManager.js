
const fs = require('fs').promises;
const path = require('path');

const TASKS_FILE = path.join(__dirname, 'tasks.json');


async function loadTasks() {
    try {
        const data = await fs.readFile(TASKS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') return [];
        throw error;
    }
}


async function saveTasks(tasks) {
    await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2));
}


async function addTask(description) {
    if (!description || !description.trim()) {
        throw new Error('Description cannot be empty.');
    }

    const tasks = await loadTasks();

    const nextId = tasks.length > 0
        ? Math.max(...tasks.map(t => t.id)) + 1
        : 1;

    const task = {
        id: nextId,
        description: description.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);
    await saveTasks(tasks);
    return task;
}


async function listTasks(filter = 'all') {
    const tasks = await loadTasks();

    if (filter === 'completed') return tasks.filter(t => t.completed);
    if (filter === 'pending') return tasks.filter(t => !t.completed);

    return tasks;
}


async function completeTask(id) {
    const tasks = await loadTasks();
    const task = tasks.find(t => t.id === id);

    if (!task) throw new Error(`Task with id ${id} not found.`);

    task.completed = true;
    await saveTasks(tasks);
    return task;
}


async function deleteTask(id) {
    const tasks = await loadTasks();
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) throw new Error(`Task with id ${id} not found.`);

    const [removed] = tasks.splice(index, 1);
    await saveTasks(tasks);
    return removed;
}


module.exports = {
    addTask,
    listTasks,
    completeTask,
    deleteTask
};
