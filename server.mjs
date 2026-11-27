import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = new Map([
  ['/', ['index.html', 'text/html']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/styles.css', ['styles.css', 'text/css']],
]);

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const file = files.get(pathname);
  if (!file) {
    response.writeHead(404).end();
    return;
  }

  const [name, contentType] = file;
  try {
    const body = await readFile(new URL(`./public/${name}`, import.meta.url));
    response.writeHead(200, { 'Content-Type': `${contentType}; charset=utf-8` }).end(body);
  } catch (error) {
    console.error(error.message);
    response.writeHead(500).end();
  }
}).listen(4175, '127.0.0.1');
