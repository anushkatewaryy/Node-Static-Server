const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000
const server = http.createServer((req, res) => {
    const cleanUrl = req.url === "/" ? "index.html" : req.url.replace(/^\/+/, "");
    const filepath = path.join(__dirname, cleanUrl);
    const extName = String(path.extname(filepath)).toLowerCase()
    const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png'
};
    const contentType = mimeTypes[extName] || 'application/octect-stream'


    fs.readFile(filepath, (err, content) => {
        if (err) {
            if (err.code === "ENOENT") {
                res.writeHead(
                    404, {'Content-Type' : 'text/html'}
                )
                res.end("File Not Found Broooo")
            }
            
        } else {
            res.writeHead(200 , {'Content-Type' : contentType})
            res.end(content,  'utf-8')
        }
    })
})

server.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
    
})