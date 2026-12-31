document.addEventListener('DOMContentLoaded', () => {
    // --- Content rendering (the content itself is in content.js) ---
    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    const titleHtml = (item) => item.link
        ? `<a class="card-link" href="${escapeHtml(item.link)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>`
        : escapeHtml(item.title);

    const descriptionHtml = (item) => item.description ? `<p>${escapeHtml(item.description)}</p>` : '';

    const projectCard = (p) => `
        <div class="project-card">
            <div class="project-img">
                <i class="${escapeHtml(p.icon || 'fas fa-code')}"></i>
            </div>
            <div class="project-info">
                <h3>${titleHtml(p)}</h3>
                ${descriptionHtml(p)}
                <div class="project-tags">
                    ${(p.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join('')}
                </div>
                ${p.link ? '<div class="project-links" aria-hidden="true"><i class="fab fa-github"></i> View</div>' : ''}
            </div>
        </div>`;

    const researchItem = (r) => `
        <div class="research-item">
            <div class="research-icon"><i class="${escapeHtml(r.icon || 'fas fa-file-alt')}"></i></div>
            <div class="research-details">
                <h3 class="research-title">${titleHtml(r)}</h3>
                ${descriptionHtml(r)}
                <span class="research-tag">${escapeHtml(r.tag)}</span>
            </div>
        </div>`;

    const updateItem = (u) => `
        <div class="update-item ${u.link ? '' : 'no-link'}">
            <div class="update-icon"><i class="${escapeHtml(u.icon || 'fas fa-exclamation-circle')}"></i></div>
            <div class="update-details">
                <h3 class="update-title">${titleHtml(u)}</h3>
                <span class="update-tag">${escapeHtml(u.tag)}</span>
            </div>
        </div>`;

    const skillCategory = (s) => `
        <div class="skill-category">
            <h3>${escapeHtml(s.category)}</h3>
            <div class="skill-tags">
                ${(s.items || []).map(item => `<span>${escapeHtml(item)}</span>`).join('')}
            </div>
        </div>`;

    // Shows `pageSize` items at a time where the page has a "load more" button,
    // and everything where it does not.
    const renderList = (containerId, buttonId, items, template, pageSize) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        const button = document.getElementById(buttonId);
        let shown = button ? pageSize : items.length;

        const render = () => {
            container.innerHTML = items.slice(0, shown).map(template).join('');
            if (button) button.parentElement.style.display = items.length > shown ? 'flex' : 'none';
        };

        if (button) {
            button.addEventListener('click', () => {
                shown += pageSize;
                render();
            });
        }
        render();
    };

    renderList('importantContainer', 'btnLoadMore', CONTENT.updates, updateItem, 10);
    renderList('researchContainer', 'btnLoadMoreResearch', CONTENT.research, researchItem, 3);
    renderList('projectsContainer', 'btnLoadMoreProjects', CONTENT.projects, projectCard, 3);
    renderList('skillsContainer', 'btnLoadMoreSkills', CONTENT.skills, skillCategory, 3);

    // --- Navbar ---
    const navbar = document.querySelector('.navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    const setMenuOpen = (open) => {
        navLinks.classList.toggle('active', open);
        navToggle.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
    };

    navToggle.addEventListener('click', () => setMenuOpen(!navLinks.classList.contains('active')));
    navLinks.addEventListener('click', (e) => {
        if (e.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            setMenuOpen(false);
            navToggle.focus();
        }
    });

    // --- Fade-in animations ---
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-up').forEach(el => fadeObserver.observe(el));

    // --- Highlight the current section in the navbar ---
    // Only the home page links to its own sections. Other pages keep the
    // highlight that is set in their HTML.
    const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if (sectionLinks.length > 0) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                sectionLinks.forEach(link => {
                    link.classList.toggle('active-link', link.getAttribute('href') === `#${entry.target.id}`);
                });
            });
        }, { rootMargin: '-50% 0px -50% 0px' });

        document.querySelectorAll('section[id]').forEach(section => sectionObserver.observe(section));
    }

    // --- Contact form (EmailJS, with a copy logged to Google Sheets) ---
    const EMAILJS_PUBLIC_KEY = 'ipFQK452e3OO4lhtZ';
    const EMAILJS_SERVICE_ID = 'service_k5zi9as';
    const EMAILJS_TEMPLATE_ID = 'template_4syi3oo';
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxqdnauWoKS_TpfjG0JovO4LPCQ_8__oZpcLNN4zAYjLqjfaYoN0GKyMBLuuWlsKtsY/exec';

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerText;
            const fields = new FormData(contactForm);

            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            // The sheet is only a log, so a failure here must not look like
            // a failed message to the visitor.
            fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: JSON.stringify({
                    name: fields.get('from_name'),
                    email: fields.get('from_email'),
                    message: fields.get('message')
                })
            }).catch(error => console.warn('Could not log the message to Google Sheets:', error));

            try {
                await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm, { publicKey: EMAILJS_PUBLIC_KEY });
            } catch (error) {
                console.error('Could not send the message:', error);
                alert('Your message could not be sent. Please use the "Send me an email" link instead.');
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                return;
            }

            submitBtn.innerText = 'Message Sent!';
            submitBtn.style.background = 'var(--accent-color)';
            contactForm.reset();

            setTimeout(() => {
                submitBtn.innerText = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        });
    }
});
