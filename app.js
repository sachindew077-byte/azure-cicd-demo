
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! My first Azure CI/CD application is working as expected.');
});

server.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});
