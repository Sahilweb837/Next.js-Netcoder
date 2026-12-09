import fs from 'node:fs';
import path from 'node:path';
const pages = JSON.parse(fs.readFileSync('data/imported-pages.json', 'utf8'));
for (const [slug, page] of Object.entries(pages)) {
  const route = slug === 'services' ? 'digital-services' : slug;
  const dir = path.join('app', route);
  fs.mkdirSync(dir, { recursive: true });
  const title = JSON.stringify(page.title);
  const description = JSON.stringify(page.description);
  const module = `import ImportedContentPage from '@/components/imported-content/ImportedContentPage';\nexport const metadata = { title: ${title}, description: ${description} };\nexport default function Page() { return <ImportedContentPage slug=${JSON.stringify(slug)} title=${title} />; }\n`;
  fs.writeFileSync(path.join(dir, 'page.tsx'), module);
}
console.log('Updated Next.js routes from static page data.');
