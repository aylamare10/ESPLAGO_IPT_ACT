
const net = require('net');
const readline = require('readline');

const nickname = process.argv[2] || 'Anonymous';
const serverHost = process.argv[3] || 'localhost';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
});

const client = net.createConnection(
    { port: 4000, host: serverHost },
    () => {
        console.log(`Connected to chat server at ${serverHost}:4000`);
        client.write(nickname + '\n');
        rl.prompt();
    }
);

client.on('data', (data) => {
    console.log(data.toString().trimEnd());
    rl.prompt();
});

client.on('end', () => {
    console.log('Disconnected from server');
    rl.close();
});

client.on('error', (err) => {
    console.error('Connection error:', err.message);
    rl.close();
});

rl.on('line', (input) => {
    if (input.trim() === '/quit') {
        client.end();
        rl.close();
        return;
    }

    client.write(input + '\n');
});
