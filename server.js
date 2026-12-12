const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000
const server = http.createServer((req, res) => {
    const filepath = path.join(__dirname, path.url === "/" ? "index.html" : "req.url")
    const extName = String(path.extname(filename)).toLowerCase()
    const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png'
};
    const contentType = mimeTypes[extName] || 'application/octect-stream'
})

server.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
    
})