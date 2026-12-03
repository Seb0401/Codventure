// Configuración de Vite. Solo agrega, en desarrollo, el guardado de la vitrina de la galería: lo que apruebas o pides
// cambiar se escribe en docs/aprobaciones.json (así Claude lo lee directo). En el juego publicado no existe.
import { defineConfig, type Plugin } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const FILE = path.resolve(process.cwd(), 'docs/aprobaciones.json');

function aprobaciones(): Plugin {
  return {
    name: 'codventure-aprobaciones',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__aprobaciones', (req, res) => {
        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.end(fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8') : '{}');
          return;
        }
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (c) => { body += c; if (body.length > 2_000_000) req.destroy(); });
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              fs.writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`);
              res.statusCode = 204;
              res.end();
            } catch { res.statusCode = 400; res.end('JSON inválido'); }
          });
          return;
        }
        res.statusCode = 405;
        res.end();
      });
    },
  };
}

export default defineConfig({ plugins: [aprobaciones()] });
