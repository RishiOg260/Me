document.addEventListener('DOMContentLoaded', () => {
    const progress = document.getElementById('progress');
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const toTop = document.getElementById('to-top');
    const navLinks = document.querySelectorAll('.nav-links a, #mobile-menu a');
    const sections = document.querySelectorAll('section[id], header');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (scrolled / height * 100) + '%';

        toTop.style.display = scrolled > 500 ? 'flex' : 'none';
    });

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(l => l.classList.remove('active'));
                const id = entry.target.id || 'top';
                const active = document.querySelector(`.nav-links a[href="#${id}"], #mobile-menu a[href="#${id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(s => observer.observe(s));
});
