import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const out = 'dist';
const template = await readFile(join(out, 'index.html'), 'utf8');
const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' });

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (match) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[match]));
}

try {
  const { routes, render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  for (const route of [...routes, '/404']) {
    const { markup, title, description } = render(route);
    const html = template
      .replace(/<title>.*?<\/title>/, () => '<title>' + escapeHtml(title) + '</title>')
      .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, () => '<meta name="description" content="' + escapeHtml(description) + '" />')
      .replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>');
    if (route === '/404') {
      await writeFile(join(out, '404.html'), html);
      continue;
    }
    const folder = join(out, route.slice(1));
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, 'index.html'), html);
  }
  console.log('Generated ' + routes.length + ' static routes and a 404 page.');
} finally {
  await vite.close();
}
