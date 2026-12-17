import compression from 'compression';
import express from 'express';
import sirv from 'sirv';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.disable('x-powered-by');
app.use(compression());
app.get('/healthz', (_req, res) => res.json({ ok: true }));
app.use(sirv('dist', { single: true }));

app.listen(port, () => {
  console.log(`hydra-tech.xyz listening on http://localhost:${port}`);
});