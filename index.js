const http = require('http')
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ 
    mensaje: 'Hola desde Docker Compose',
    tipo: 'compose',
    status: 'online'
  }))
}).listen(3000)