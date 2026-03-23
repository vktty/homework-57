import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const { method, url } = req;

    if (method === 'POST' && url === '/submit') {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid form data' }));
    }

    res.statusCode = 404;
    res.end(JSON.stringify({ error: '404 Not Found' }));
});

server.listen(PORT, () =>
    console.log(`Server started at http://localhost:${PORT}/`),
);
