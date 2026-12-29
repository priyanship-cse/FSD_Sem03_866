
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {

    // Route 1: Home Page
    if (req.method === 'GET' && req.url === '/') {

        res.writeHead(200, {
            'Content-Type': 'text/plain',
            'Cache-Control': 'no-cache'
        });

        res.end('Welcome to Node.js HTTP Server!');

    }

    // Route 2: About Page
    else if (req.method === 'GET' && req.url === '/about') {

        res.writeHead(200, {
            'Content-Type': 'text/html',
            'Cache-Control': 'no-cache'
        });

        res.end(`
            <html>
                <head>
                    <title>About Us</title>
                </head>
                <body>
                    <h1>About Node.js Server</h1>
                    <p>This is a simple HTML page.</p>
                    <p>Created using Node.js HTTP module.</p>
                </body>
            </html>
        `);

    }

    // Route 3: Server Information
    else if (req.method === 'GET' && req.url === '/info') {

        res.writeHead(200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache'
        });

        const info = {
            server: 'Node.js HTTP Server',
            port: PORT,
            method: req.method,
            url: req.url,
            status: 'Running Successfully'
        };

        res.end(JSON.stringify(info, null, 2));

    }

    // Route 4: Not Found
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain',
            'Cache-Control': 'no-cache'
        });

        res.end('404 Not Found - Requested Route Does Not Exist');

    }

});

// Start Server
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
