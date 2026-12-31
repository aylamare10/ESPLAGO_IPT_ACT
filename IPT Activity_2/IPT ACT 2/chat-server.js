
const net = require('net');

const clients = [];

const server = net.createServer((socket) => {
    let nickname = null;

    socket.write('Welcome to the chat server!\n');
    socket.write('Please enter your nickname: ');

    socket.on('data', (data) => {
        const message = data.toString().trim();

        if (nickname === null) {
            nickname = message || `User${clients.length + 1}`;
            clients.push({ socket, nickname });

            socket.write(`Hello, ${nickname}! You are now in the chat.\n`);
            broadcast(`${nickname} has joined the chat.`, socket);
            console.log(`Registered: ${nickname}`);
            return;
        }

        if (message === '/users') {
            const userList = clients.map(c => c.nickname).join(', ');
            socket.write(`Online users: ${userList}\n`);
            return;
        }

        if (message === '/quit') {
            socket.end();
            return;
        }

        broadcast(`${nickname}: ${message}`, socket);
    });

    socket.on('end', () => {
        const index = clients.findIndex(c => c.socket === socket);

        if (index !== -1) {
            const name = clients[index].nickname;
            clients.splice(index, 1);
            broadcast(`${name} has left the chat.`);
            console.log(`Disconnected: ${name}`);
        }
    });

    socket.on('error', (err) => {
        console.error('Socket error:', err.message);
    });
});

function broadcast(message, excludeSocket = null) {
    clients.forEach(client => {
        if (
            client.socket &&
            !client.socket.destroyed &&
            client.socket !== excludeSocket
        ) {
            client.socket.write(message + '\n');
        }
    });
}

const PORT = 4000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Chat server running on port ${PORT}`);
    console.log('Waiting for clients to connect...');
});

server.on('error', (err) => {
    console.error('Server error:', err.message);
});
