 const http = require('http');
const {readFileSync} = require('fs');
const path = require('path')
const HomePage = readFileSync(path.join(__dirname,'./index.html'))
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.write(HomePage);
    res.end();
});

server.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});
