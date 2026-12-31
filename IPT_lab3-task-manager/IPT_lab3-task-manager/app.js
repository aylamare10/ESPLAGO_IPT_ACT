
const readline = require('readline');
const taskManager = require('./taskManager');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'task> '
});

console.log('=================================');
console.log('       Task Manager CLI');
console.log('=================================');
console.log('Commands:');
console.log(' add "description"  - Add a new task');
console.log(' list               - Show all tasks');
console.log(' complete <id>       - Mark a task completed');
console.log(' delete <id>         - Remove a task');
console.log(' exit                - Quit');
console.log('=================================');
console.log('');

rl.prompt();

rl.on('line', async (line) => {
    const input = line.trim();

    if (!input) {
        rl.prompt();
        return;
    }

    const parts = input.split(' ');
    const command = parts[0].toLowerCase();

    try {
        switch (command) {
            case 'add': {
                const description = parts.slice(1).join(' ');

                if (!description) {
                    console.log('Usage: add "description"');
                    break;
                }

                const task = await taskManager.addTask(description);

                console.log(
                    `Added task [${task.id}]: ${task.description}`
                );
                break;
            }

            case 'list': {
                const tasks = await taskManager.listTasks();

                if (tasks.length === 0) {
                    console.log('No tasks yet.');
                    break;
                }

                tasks.forEach(task => {
                    const status = task.completed ? '✅' : '⏳';
                    const date = new Date(
                        task.createdAt
                    ).toLocaleDateString();

                    console.log(
                        `${status} [${task.id}] ${task.description} (${date})`
                    );
                });

                break;
            }

            case 'complete': {
                const id = parseInt(parts[1], 10);

                if (isNaN(id)) {
                    console.log('Usage: complete <id>');
                    break;
                }

                const task = await taskManager.completeTask(id);

                console.log(
                    `Completed task [${task.id}]: ${task.description}`
                );
                break;
            }

            case 'delete': {
                const id = parseInt(parts[1], 10);

                if (isNaN(id)) {
                    console.log('Usage: delete <id>');
                    break;
                }

                const removed = await taskManager.deleteTask(id);

                console.log(
                    `Deleted task [${removed.id}]: ${removed.description}`
                );
                break;
            }

            case 'exit': {
                console.log('Goodbye!');
                rl.close();
                return;
            }

            default: {
                console.log(
                    'Unknown command. Try: add, list, complete, delete, exit'
                );
            }
        }
    } catch (error) {
        console.error('Error:', error.message);
    }

    rl.prompt();
});

rl.on('close', () => {
    process.exit(0);
});
