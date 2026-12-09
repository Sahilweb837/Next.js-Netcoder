import fs from 'node:fs';
import path from 'node:path';
const root = process.argv[2] ? path.resolve(process.argv[2]) : path.join(process.cwd(), 'site-source/resources/views');
const output = path.join(process.cwd(), 'data/imported-pages.json');
const routes = {};
for (const name of fs.readdirSync(root)) {
  if (!name.endsWith('.blade.php') || ['index.blade.php', 'post.blade.php'].includes(name)) continue;
  const source = fs.readFileSync(path.join(root, name), 'utf8');
  const key = name.slice(0, -'.blade.php'.length).replace('&', '-');
  const title = source.match(/@section\(['"]title['"]\s*,\s*['"]([^'"]+)/)?.[1] || key.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
  const description = source.match(/@section\(['"]meta_description['"]\s*,\s*['"]([^'"]+)/)?.[1] || '';
  const body = source.match(/@section\(['"]content['"]\)([\s\S]*?)@endsection/)?.[1] || '';
  const html = body
    .replace(/@verbatim[\s\S]*?@endverbatim/g, '')
    .replace(/@php[\s\S]*?@endphp/g, '')
    .replace(/@(?:if|elseif|else|endif|foreach|endforeach|for|endfor|while|endwhile|auth|endauth|guest|endguest|isset|endisset|csrf|method|include|yield|extends|section|endsection|push|endpush|stack)\b[^\n]*/g, '')
    .replace(/\{\{\s*asset\(['"]([^'"]+)['"]\)\s*\}\}/g, '/site-assets/$1')
    .replace(/\{\{\s*url\(['"]([^'"]+)['"]\)\s*\}\}/g, '/$1')
    .replace(/\b(src|href)=(['"])(?:\.\/)?(images|uploads)\//gi, '$1=$2/site-assets/$3/')
    .replace(/\{!![\s\S]*?!!\}/g, '')
    .replace(/\{\{[\s\S]*?\}\}/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<!--([\s\S]*?)-->/g, '');
  routes[key] = { title, description, html };
}
fs.writeFileSync(output, JSON.stringify(routes));
console.log(`Generated static content for ${Object.keys(routes).length} public pages.`);
