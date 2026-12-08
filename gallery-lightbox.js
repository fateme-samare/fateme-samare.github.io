(() => {
    const overlay = document.getElementById('lightbox');
    const fullImage = document.getElementById('lightbox-img');
    const closeButton = document.getElementById('lightbox-close');
    const prevButton = document.getElementById('prev');
    const nextButton = document.getElementById('next');
    const controls = [prevButton, closeButton, nextButton];
    const thumbs = Array.from(document.querySelectorAll('.artwork[data-lightbox-src]'));
    let index = 0;
    let opener = null;
    let opened = false;

    const show = (step) => {
        if (!thumbs.length) return;
        index = (index + step + thumbs.length) % thumbs.length;
        const thumb = thumbs[index];
        fullImage.src = thumb.dataset.lightboxSrc;
        fullImage.alt = thumb.querySelector('img')?.alt || 'Enlarged artwork';
    };
    const close = () => {
        if (!opened) return;
        opened = false;
        overlay.style.display = 'none';
        overlay.setAttribute('aria-hidden', 'true');
        if (opener) opener.focus({ preventScroll: true });
        opener = null;
    };
    thumbs.forEach((thumb, position) => {
        const open = () => {
            index = position;
            opener = thumb;
            opened = true;
            show(0);
            overlay.style.display = 'flex';
            overlay.setAttribute('aria-hidden', 'false');
            closeButton.focus({ preventScroll: true });
        };
        thumb.addEventListener('click', open);
        thumb.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            open();
        });
    });
    closeButton.addEventListener('click', close);
    prevButton.addEventListener('click', () => show(-1));
    nextButton.addEventListener('click', () => show(1));
    overlay.addEventListener('click', (event) => { if (event.target === overlay) close(); });
    document.addEventListener('keydown', (event) => {
        if (!opened || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            show(-1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            show(1);
        } else if (event.key === 'Escape') {
            event.preventDefault();
            close();
        } else if (event.key === 'Tab') {
            const at = controls.indexOf(document.activeElement);
            if ((event.shiftKey && at === 0) || (!event.shiftKey && at === controls.length - 1) || at < 0) {
                event.preventDefault();
                controls[event.shiftKey ? controls.length - 1 : 0].focus();
            }
        }
    });
})();
