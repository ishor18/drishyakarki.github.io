// Turns the content in content.js into HTML.
// script.js uses it in the browser and tools/build.js uses it to write the same HTML into the pages.
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

// "level" is the heading level of the item titles, one below the heading of their section.
const renderList = (name, level) => {
    const link = (url, label, about) => `
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${about ? ` aria-label="${escapeHtml(`${label}, ${about}`)}"` : ''}>${escapeHtml(label)}</a>`;

    const heading = (text) => `<${level} class="item-title">${escapeHtml(text)}</${level}>`;

    const linkRow = (item) => (item.links || []).length === 0 ? '' : `
        <p class="link-row">${item.links.map(l => link(l.url, l.label, item.title)).join('')}</p>`;

    const authorsHtml = (authors) => escapeHtml(authors).replace('Drishya Karki', '<strong>Drishya Karki</strong>');

    const citeHtml = (paper) => !paper.bibtex ? '' : `
        <details class="cite">
            <summary>Cite this paper</summary>
            <pre tabindex="0">${escapeHtml(paper.bibtex)}</pre>
            <button type="button" class="btn btn-small" data-copy>Copy BibTeX</button>
        </details>`;

    const timelineItem = (e) => `
        <li>
            <span class="meta date">${escapeHtml(e.date)}</span>
            <span class="item-title">${e.url ? link(e.url, e.title) : escapeHtml(e.title)}</span>
            <span class="meta">${escapeHtml(e.place)}</span>
        </li>`;

    const templates = {
        experience: (e) => `
            <li>
                <span class="meta date">${escapeHtml(e.date)}</span>
                <span class="item-title">${escapeHtml(e.title)}</span>
                <span class="meta">${escapeHtml(e.place)}</span>
            </li>`,
        education: timelineItem,
        awards: timelineItem,
        papers: (p) => `
            <article class="paper">
                <p class="meta date">${escapeHtml(p.venue)}</p>
                <div>
                    ${heading(p.title)}
                    <p class="meta">${authorsHtml(p.authors)}</p>
                    <p>${escapeHtml(p.description)}</p>
                    ${linkRow(p)}
                    ${citeHtml(p)}
                </div>
            </article>`,
        projects: (p) => `
            <article class="project">
                ${heading(p.title)}
                <p>${escapeHtml(p.description)}</p>
                ${linkRow(p)}
            </article>`,
        updates: (u) => `
            <li>
                <span class="meta date">${escapeHtml(u.date)}</span>
                <span>${u.url ? link(u.url, u.title) : escapeHtml(u.title)}</span>
            </li>`,
        skills: (s) => `
            <div>
                <dt>${escapeHtml(s.category)}</dt>
                <dd>${escapeHtml(s.items.join(', '))}</dd>
            </div>`
    };

    const items = CONTENT[name].map(templates[name]);
    // The trail starts at the first job.
    if (name === 'experience') items.reverse();
    const shown = name === 'updates' ? 5 : items.length;
    return {
        items: items.slice(0, shown).join(''),
        older: items.length <= shown ? '' : `
        <details class="older">
            <summary>Older updates</summary>
            <ul class="updates">${items.slice(shown).join('')}</ul>
        </details>`
    };
};
