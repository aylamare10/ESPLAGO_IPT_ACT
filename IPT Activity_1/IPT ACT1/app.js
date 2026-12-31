// app.js

// Import built-in modules
const os = require('os');
const fs = require('fs').promises;
const path = require('path');
const http = require('http');

// Display system information
console.log('=== System Information ===');
console.log(`Hostname: ${os.hostname()}`);
console.log(`Platform: ${os.platform()}`);
console.log(`Architecture: ${os.arch()}`);
console.log(`Total Memory: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
console.log(`Free Memory: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
console.log(`CPUs: ${os.cpus().length}`);

// Write system info to a log file
const logDir = path.join(__dirname, 'logs');
const logFile = path.join(logDir, 'system-info.log');

(async function createLog() {
    try {
        await fs.mkdir(logDir, { recursive: true });

        const logData = `System Info Log - ${new Date().toISOString()}
Hostname: ${os.hostname()}
Platform: ${os.platform()}
Total Memory: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB
---`;

        await fs.writeFile(logFile, logData);

        console.log(`\nLog file created: ${logFile}`);
    } catch (error) {
        console.error('Error writing log file:', error);
    }
})();

// Create an HTTP server
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Integrative Programming - Lesson 1</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 800px;
                    margin: 50px auto;
                    padding: 20px;
                }

                h1 {
                    color: #2c3e50;
                }

                .info {
                    background: #ecf0f1;
                    padding: 15px;
                    border-radius: 5px;
                }

                .info p {
                    margin: 5px 0;
                }
            </style>
        </head>

        <body>
            <h1>Welcome to Integrative Programming and Technologies 1</h1>

            <div class="info">
                <h2>System Information</h2>

                <p>
                    <strong>Hostname:</strong> ${os.hostname()}
                </p>

                <p>
                    <strong>Platform:</strong> ${os.platform()}
                </p>

                <p>
                    <strong>Node.js Version:</strong> ${process.version}
                </p>
            </div>

            <p>
                Check the logs folder for system information log file.
            </p>
        </body>
        </html>
    `);
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`\nServer running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});