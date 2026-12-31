// Run "node tools/build.js" after changing any page, style, script or content.js.
//
// It writes the lists from content.js into the pages, so search engines can read them without
// running JavaScript. It also updates the data for Google, llms.txt, the dates in sitemap.xml,
// and the ?v= part of the style and script links, so browsers never mix old and new files.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, text) => {
    if (fs.existsSync(path.join(root, file)) && read(file) === text) return;
    fs.writeFileSync(path.join(root, file), text);
    console.log('updated', file);
};

const { CONTENT, renderList } = vm.runInNewContext(
    `${read('js/content.js')}\n${read('js/render.js')}\n({ CONTENT, renderList })`
);

const site = 'https://drishyakarki.com.np/';
const pages = ['index.html', 'about.html', 'research.html', 'projects.html', 'skills.html', 'contact.html'];
const address = (page) => site + (page === 'index.html' ? '' : page);

// --- Data for search engines (schema.org) ---
const personId = `${site}#person`;
const websiteId = `${site}#website`;
const job = CONTENT.experience[0];

const person = {
    '@type': 'Person',
    '@id': personId,
    name: 'Drishya Karki',
    givenName: 'Drishya',
    familyName: 'Karki',
    alternateName: ['Drishya', 'दृश्य'],
    url: site,
    image: `${site}images/dk.webp`,
    description: 'AI researcher from Nepal working on computer vision and language models.',
    jobTitle: job.title,
    worksFor: { '@type': 'Organization', name: job.place },
    affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Liège', url: 'https://www.uliege.be/' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Pokhara University' },
    knowsAbout: ['Computer vision', 'Video understanding', 'Language models', 'Action recognition', 'Representation learning'],
    sameAs: [
        'https://www.linkedin.com/in/drishya-karki/',
        'https://github.com/drishyakarki',
        'https://scholar.google.com/citations?user=kEiZrhYAAAAJ',
        'https://www.researchgate.net/profile/Drishya-Karki',
        'https://huggingface.co/drishya1',
        'https://ivul.kaust.edu.sa/profiles/drishya-karki'
    ]
};

const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: 'Drishya Karki',
    alternateName: ['Drishya', 'drishyakarki.com.np'],
    url: site,
    inLanguage: 'en',
    publisher: { '@id': personId }
};

const papers = CONTENT.papers.map(p => ({
    '@type': 'ScholarlyArticle',
    headline: p.title,
    name: p.title,
    description: p.description,
    datePublished: p.bibtex.match(/year\s*=\s*\{(\d{4})\}/)[1],
    url: p.links[0].url,
    sameAs: p.links.filter(l => l.label === 'arXiv').map(l => l.url),
    author: p.authors.split(', ').map(name => name === person.name
        ? { '@type': 'Person', '@id': personId, name, url: site }
        : { '@type': 'Person', name })
}));

const dataFor = (page, title) => {
    const url = address(page);
    if (page === 'index.html') {
        return [website, { '@type': 'ProfilePage', '@id': `${url}#page`, url, name: title, isPartOf: { '@id': websiteId }, mainEntity: person }];
    }
    const name = title.split(' | ')[0];
    return [
        { '@type': 'WebPage', '@id': `${url}#page`, url, name: title, isPartOf: { '@id': websiteId }, about: { '@type': 'Person', '@id': personId, name: person.name, url: site } },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: person.name, item: site },
                { '@type': 'ListItem', position: 2, name, item: url }
            ]
        },
        ...(page === 'research.html' ? papers : [])
    ];
};

// --- Pages ---
const version = (file) => crypto.createHash('sha256').update(read(file)).digest('hex').slice(0, 8);

const fill = (html, name, make) => html.replace(
    new RegExp(`( *)<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`),
    (all, indent) => `${indent}<!-- build:${name} -->\n${indent}${make(all).trim()}\n${indent}<!-- /build:${name} -->`
);

for (const page of [...pages, '404.html']) {
    let html = read(page);
    const title = html.match(/<title>(.*?)<\/title>/)[1];

    for (const name of Object.keys(CONTENT)) {
        html = fill(html, name, (all) => {
            const [, open, tag] = all.match(new RegExp(`(<(\\w+)[^>]* data-list="${name}">)`));
            const before = html.slice(0, html.indexOf(`<!-- build:${name} -->`));
            const level = before.slice(before.lastIndexOf('<section')).includes('<h1') ? 'h2' : 'h3';
            const { items, older } = renderList(name, level);
            return `${open}${items}</${tag}>${older}`;
        });
    }

    html = fill(html, 'data', () => {
        const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': dataFor(page, title) });
        return `<script type="application/ld+json">${data.replace(/</g, '\\u003c')}</script>`;
    });

    html = html.replace(/(href|src)="(\/?)((?:css|js)\/[\w.-]+?\.(?:css|js))(?:\?v=\w+)?"/g,
        (all, attribute, slash, file) => `${attribute}="${slash}${file}?v=${version(file)}"`);
    write(page, html);
}

// --- sitemap.xml: a page gets a new date when it differs from the last commit ---
const changed = (page) => {
    try {
        return execFileSync('git', ['show', `HEAD:${page}`], { cwd: root, encoding: 'utf8' }) !== read(page);
    } catch {
        return true;
    }
};
const oldSitemap = read('sitemap.xml');
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => {
    const old = oldSitemap.split(`<loc>${address(page)}</loc>`)[1]?.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
    return `    <url>
        <loc>${address(page)}</loc>
        <lastmod>${changed(page) || !old ? today : old}</lastmod>
    </url>`;
}).join('\n')}
</urlset>
`);

// --- llms.txt: a plain summary for AI assistants (https://llmstxt.org) ---
const mainLink = (item) => item.links?.[0]?.url || item.url;
const line = (item, text) => `- [${item.title}](${mainLink(item)}): ${text}`;
write('llms.txt', `# Drishya Karki

> ${person.description} ${job.title} at ${job.place} and master's student in computer science at the University of Liège, Belgium.

His name, Drishya (दृश्य), means "scene" in Nepali.

## Pages

${pages.map(page => `- [${read(page).match(/<title>(.*?)<\/title>/)[1]}](${address(page)})`).join('\n')}

## Papers

${CONTENT.papers.map(p => line(p, `${p.venue}. ${p.description}`)).join('\n')}

## Projects

${CONTENT.projects.map(p => line(p, p.description)).join('\n')}

## Experience

${CONTENT.experience.map(e => `- ${e.title}, ${e.place}, ${e.date}`).join('\n')}

## Profiles

${person.sameAs.map(url => `- <${url}>`).join('\n')}
`);
