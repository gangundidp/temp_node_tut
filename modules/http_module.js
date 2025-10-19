const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Welcome to our Homepage');
    }
    if (req.url === '/about') {
        res.end("This is our history...")
    }
    res.end(`<h1>Oops!
<p>You are in the page which is not existing..</p>
<a href="/">Back to Home</a>`);
})

server.listen(5000);