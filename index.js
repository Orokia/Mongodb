import http from "http";

const server = http.createServer((req, res) => {
    response.writeHead(200, {'Content-Type': 'application/json'})
    response.end(json.stringnify({
        data:'hello word',
    }));
    
})
server.listen(3000);