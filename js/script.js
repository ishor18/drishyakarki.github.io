document.addEventListener('DOMContentLoaded', () => {
    // --- Content rendering (the content itself is in content.js) ---
    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    const link = (url, label, about) => `
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${about ? ` aria-label="${escapeHtml(`${label}, ${about}`)}"` : ''}>${escapeHtml(label)}</a>`;

    // Item titles sit one level below the heading of the section they are in.
    let level = 'h3';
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
            <span class="meta">${escapeHtml(e.date)}</span>
            <span class="item-title">${e.url ? link(e.url, e.title) : escapeHtml(e.title)}</span>
            <span class="meta">${escapeHtml(e.place)}</span>
        </li>`;

    const templates = {
        experience: (e) => `
            <li>
                <span class="meta">${escapeHtml(e.date)}</span>
                <span class="item-title">${escapeHtml(e.title)}</span>
                <span class="meta">${escapeHtml(e.place)}</span>
            </li>`,
        education: timelineItem,
        awards: timelineItem,
        papers: (p) => `
            <article class="paper">
                <p class="meta">${escapeHtml(p.venue)}</p>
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
                <span class="meta">${escapeHtml(u.date)}</span>
                <span>${u.url ? link(u.url, u.title) : escapeHtml(u.title)}</span>
            </li>`,
        skills: (s) => `
            <div>
                <dt>${escapeHtml(s.category)}</dt>
                <dd>${escapeHtml(s.items.join(', '))}</dd>
            </div>`
    };

    document.querySelectorAll('[data-list]').forEach(container => {
        const name = container.dataset.list;
        level = container.closest('section').querySelector('h1') ? 'h2' : 'h3';
        const items = CONTENT[name].map(templates[name]);
        // The trail starts at the first job.
        if (name === 'experience') items.reverse();
        const shown = name === 'updates' ? 5 : items.length;
        container.innerHTML = items.slice(0, shown).join('');
        if (items.length > shown) {
            container.insertAdjacentHTML('afterend', `
                <details class="older">
                    <summary>Older updates</summary>
                    <ul class="updates">${items.slice(shown).join('')}</ul>
                </details>`);
        }
    });

    // The sections above fill in after the page loads, so a link such as
    // index.html#projects has to be followed again once they are in place.
    if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: 'instant' });
    }

    document.querySelectorAll('[data-copy]').forEach(button => {
        button.addEventListener('click', async () => {
            const pre = button.parentElement.querySelector('pre');
            try {
                await navigator.clipboard.writeText(pre.textContent);
                button.textContent = 'Copied';
            } catch {
                getSelection().selectAllChildren(pre);
                button.textContent = 'Selected, press Ctrl+C';
            }
            setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 2500);
        });
    });

    // --- Scene: picking a word shows that part of the picture ---
    const sceneParts = document.querySelectorAll('[data-part]');
    const sceneWords = document.querySelectorAll('[data-find]');
    let picked = '';

    const showPart = (name) => {
        sceneParts.forEach(part => part.classList.toggle('dimmed', name !== '' && part.dataset.part !== name));
        sceneWords.forEach(word => word.setAttribute('aria-pressed', String(word.dataset.find === name)));
    };

    sceneWords.forEach(word => {
        const name = word.dataset.find;
        word.addEventListener('click', () => {
            picked = picked === name ? '' : name;
            showPart(picked);
        });
        word.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') showPart(name); });
        word.addEventListener('pointerleave', () => showPart(picked));
    });
    showPart('');

    // --- Phone menu ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    const setMenuOpen = (open) => {
        navLinks.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.textContent = open ? 'Close' : 'Menu';
    };

    navToggle.addEventListener('click', () => setMenuOpen(!navLinks.classList.contains('open')));
    navLinks.addEventListener('click', (e) => {
        if (e.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
            setMenuOpen(false);
            navToggle.focus();
        }
    });

    // --- Highlight the current section in the navbar (home page only) ---
    const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if (sectionLinks.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                sectionLinks.forEach(a => {
                    if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
                    else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-25% 0px -75% 0px' });
        document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
    }

    // --- Contact form (delivered by EmailJS) ---
    // These IDs are public by design. Never put a private key here.
    const EMAILJS = {
        service_id: 'service_k5zi9as',
        template_id: 'template_4syi3oo',
        user_id: 'ipFQK452e3OO4lhtZ'
    };

    const form = document.getElementById('contact-form');
    if (form) {
        const button = form.querySelector('button');
        const status = document.getElementById('form-status');

        const showStatus = (message, failed) => {
            status.textContent = message;
            status.classList.toggle('failed', Boolean(failed));
        };

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fields = Object.fromEntries(new FormData(form));

            // People never see this field, so only a bot fills it in.
            const isBot = fields.website !== '';
            delete fields.website;

            button.disabled = true;
            showStatus('Sending...');
            try {
                if (!isBot) {
                    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ ...EMAILJS, template_params: fields }),
                        signal: AbortSignal.timeout(20000)
                    });
                    if (!response.ok) throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
                }
                form.reset();
                showStatus('Message sent. Thank you, I will get back to you.');
            } catch (error) {
                console.error('Could not send the message:', error);
                showStatus('Your message was not sent. Your text is still here, so you can try again or email me directly.', true);
            } finally {
                button.disabled = false;
            }
        });
    }
});
