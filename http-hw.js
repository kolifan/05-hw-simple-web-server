import http from 'node:http';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    const url = new URL(req.url, `http://${req.headers.host}`);
    const name = url.searchParams.get('name');
    if (name && name.length > 0) {
        res.write(`<h1>Hello ${name}</h1>`);
    } else {
        res.write(`<h1>Hello Noname</h1>`);
    }
    res.end();
})

server.listen(port, () => console.log(`Server is running on port ${port}. Press Ctrl+C to quit.`));