import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const { method, url } = req;
    if (method === 'GET' && url === '/') {
        const homeFile = path.join(
            __dirname,
            '..',
            '..',
            'src',
            'pages',
            'index.html',
        );
        const readHomeFile = fs.createReadStream(homeFile);
        res.setHeader('Content-Type', 'text/html');
        readHomeFile.pipe(res);
        return;
    }

    if (method === 'GET' && url === '/about') {
        const aboutFile = path.join(
            __dirname,
            '..',
            '..',
            'src',
            'pages',
            'about.html',
        );
        console.log(aboutFile);
        const readAboutFile = fs.createReadStream(aboutFile);
        res.setHeader('Content-Type', 'text/html');
        readAboutFile.pipe(res);
        return;
    }

    if (method === 'GET' && url === '/contact') {
        const contactFile = path.join(
            __dirname,
            '..',
            '..',
            'src',
            'pages',
            'contact.html',
        );
        const readContactFile = fs.createReadStream(contactFile);
        res.setHeader('Content-Type', 'text/html');
        readContactFile.pipe(res);
        return;
    }
    res.statusCode = 404;
    res.end(JSON.stringify({ error: '404 Not Found' }));
});

server.listen(PORT, () =>
    console.log(`Server started at http://localhost:${PORT}/`),
);
