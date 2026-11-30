function alternarTrimestre(trimestreId) {
    const conteudos = document.querySelectorAll('.conteudo-trimestre');
    conteudos.forEach(conteudo => conteudo.classList.remove('ativo'));

    const botoes = document.querySelectorAll('.btn-trimestre');
    botoes.forEach(botao => botao.classList.remove('ativo'));

    const trimestreAlvo = document.getElementById(trimestreId);
    if (trimestreAlvo) {
        trimestreAlvo.classList.add('ativo');
    }

    const botaoAlvo = document.querySelector(`.btn-trimestre[data-trim="${trimestreId}"]`);
    if (botaoAlvo) {
        botaoAlvo.classList.add('ativo');
    }

    if (history.pushState) {
        history.pushState(null, null, `#${trimestreId}`);
    } else {
        location.hash = `#${trimestreId}`;
    }
}

function initNavbarScroll() {
    const navbar = document.querySelector('.barra-nav');
    if (!navbar) return;

    const atualizarEstadoScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 24);
    };

    atualizarEstadoScroll();
    window.addEventListener('scroll', atualizarEstadoScroll, { passive: true });
}

function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.menu-nav');
    if (!toggle || !menu) return;

    const fecharMenu = () => {
        menu.classList.remove('aberto');
        toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        toggle.setAttribute('aria-expanded', String(aberto));
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', fecharMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            fecharMenu();
        }
    });
}

function initScrollReveal() {
    const alvos = document.querySelectorAll(
        '.hero-conteudo, .topo-conteudo, .sobre-grid, .area-row, .card-atividade, .secao1-title'
    );
    if (!alvos.length) return;

    alvos.forEach((el, index) => {
        el.classList.add('reveal');
        if (el.classList.contains('card-atividade') || el.classList.contains('area-row')) {
            el.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
        }
    });

    if (!('IntersectionObserver' in window)) {
        alvos.forEach(el => el.classList.add('reveal--visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal--visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    alvos.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) {
        alternarTrimestre(hash);
    }

    window.addEventListener('hashchange', () => {
        const newHash = window.location.hash.replace('#', '');
        if (newHash && document.getElementById(newHash)) {
            alternarTrimestre(newHash);
        }
    });

    initNavbarScroll();
    initMobileMenu();
    initScrollReveal();
});
