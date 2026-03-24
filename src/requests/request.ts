import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import querystring from 'node:querystring';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const { method, url, headers } = req;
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

    if (method === 'GET' && url === '/submit') {
        const submitFile = path.join(
            __dirname,
            '..',
            '..',
            'src',
            'pages',
            'submit.html',
        );
        const readSubmitFile = fs.createReadStream(submitFile);
        res.setHeader('Content-Type', 'text/html');
        readSubmitFile.pipe(res);
        return;
    }

    if (
        method === 'POST' &&
        url === '/submit' &&
        headers['content-type'] === 'application/x-www-form-urlencoded'
    ) {
        let body = '';

        req.on('data', (chunk) => {
            const maxPayloadSize = 1_000_000;
            body += chunk;

            if (body.length > maxPayloadSize) {
                res.statusCode = 413;
                res.end(JSON.stringify({ error: 'Payload Too Large' }));
                req.destroy();
            }
        });

        req.on('end', () => {
            try {
                const parsedData = querystring.parse(body);
                const name = parsedData.name;
                const email = parsedData.email;

                const html = `
                <h1>Form Submitted</h1>
                <p>Name: ${name}</p>
                <p>Email: ${email}</p>
                `;

                if (!name || !email) {
                    res.statusCode = 400;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ error: 'Invalid form data' }));
                    return;
                }

                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html');
                res.setHeader('Content-Length', Buffer.byteLength(html));
                res.setHeader('X-Content-Type-Options', 'nosniff');
                res.end(html);
            } catch (error) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Internal Server Error' }));
                return;
            }
        });

        return;
    }

    res.statusCode = 404;
    res.end(JSON.stringify({ error: '404 Not Found' }));
});

server.listen(PORT, () =>
    console.log(`Server running at http://localhost:${PORT}/`),
);
