// ========== DOM READY ==========
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initParticles();
    initScrollAnimations();
    initCounters();
    initTabs();
    initDepoimentos();
    initFAQ();
    initChatbot();
    initForm();
    initBackToTop();
    initSmoothScroll();
});

// ========== NAVBAR ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link, .nav-btn-primary').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ========== PARTICLES ==========
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.opacity = Math.random() * 0.4 + 0.1;
        container.appendChild(particle);
    }
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-header, .plano-card, .aula-card, .dica-card, .info-card, .beneficio-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ========== COUNTERS ==========
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                const increment = target / speed;
                let current = 0;

                const updateCounter = () => {
                    if (current < target) {
                        current += Math.ceil(increment);
                        if (current > target) current = target;
                        counter.textContent = current + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };

                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ========== TABS ==========
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// ========== DEPOIMENTOS SLIDER ==========
function initDepoimentos() {
    const cards = document.querySelectorAll('.depoimento-card');
    const dotsContainer = document.getElementById('depoDots');
    const prevBtn = document.getElementById('depoPrev');
    const nextBtn = document.getElementById('depoNext');
    let currentIndex = 0;
    let autoSlide;

    // Create dots
    cards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'depo-dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.depo-dot');

    function goToSlide(index) {
        cards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        cards[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        const newIndex = (currentIndex + 1) % cards.length;
        goToSlide(newIndex);
    }

    function prevSlide() {
        const newIndex = (currentIndex - 1 + cards.length) % cards.length;
        goToSlide(newIndex);
    }

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 6000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
    });

    startAutoSlide();
}

// ========== FAQ ==========
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Open clicked if wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ========== CHATBOT ==========
function initChatbot() {
    const toggle = document.getElementById('chatbotToggle');
    const window = document.getElementById('chatbotWindow');
    const close = document.getElementById('chatbotClose');
    const messages = document.getElementById('chatbotMessages');
    const input = document.getElementById('chatbotInput');
    const send = document.getElementById('chatbotSend');
    const suggestions = document.querySelectorAll('.suggestion-btn');
    const notification = document.querySelector('.chatbot-notification');

    let notificationShown = true;

    function toggleChat() {
        window.classList.toggle('open');
        if (window.classList.contains('open')) {
            input.focus();
            if (notificationShown) {
                notification.style.display = 'none';
                notificationShown = false;
            }
        }
    }

    toggle.addEventListener('click', toggleChat);
    close.addEventListener('click', toggleChat);

    function addMessage(text, isUser = false) {
        const message = document.createElement('div');
        message.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = `<i class="fas ${isUser ? 'fa-user' : 'fa-robot'}"></i>`;
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = `
            <p>${text}</p>
            <span class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        `;
        
        message.appendChild(avatar);
        message.appendChild(content);
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function getBotResponse(userText) {
        const text = userText.toLowerCase();
        
        if (text.includes('horário') || text.includes('funcionamento') || text.includes('hora')) {
            return 'Funcionamos de segunda a sexta das 5h às 23h, sábados das 7h às 20h e domingos das 8h às 14h. Feriados consulte nosso app!';
        }
        if (text.includes('chegar') || text.includes('local') || text.includes('endereço') || text.includes('mapa')) {
            return 'Estamos na Av. Fitness Pro, 1500 - Jardim Saúde, São Paulo. Temos estacionamento próprio gratuito! Clique em "Abrir no Google Maps" na seção de localização.';
        }
        if (text.includes('plano') || text.includes('preço') || text.includes('valor') || text.includes('mensal')) {
            return 'Temos 3 planos: Mensal (R$149/mês), Trimestral (R$129/mês - mais popular!) e Anual (R$99/mês). Todos incluem acesso ilimitado. Quer saber mais detalhes?';
        }
        if (text.includes('conhecer') || text.includes('visita') || text.includes('experimental')) {
            return 'Oferecemos 7 dias gratuitos! Preencha o formulário na seção "Cadastre-se" e agende sua visita. Um consultor vai te acompanhar em todo o tour.';
        }
        if (text.includes('musculação') || text.includes('aparelho')) {
            return 'Nossa área de musculação tem mais de 200 equipamentos Life Fitness e Hammer Strength, incluindo peso livre, máquinas e área funcional integrada.';
        }
        if (text.includes('aula') || text.includes('coletiva')) {
            return 'Oferecemos HIIT, Yoga, Body Combat, Spinning, Hidroginástica, Power Lift e muito mais! Até 30 aulas por dia. Veja a seção "Aulas" para mais detalhes.';
        }
        if (text.includes('oi') || text.includes('olá') || text.includes('hey')) {
            return 'Olá! Tudo bem? Sou o assistente da ProFit. Posso te ajudar com informações sobre planos, horários, localização, aulas e mais!';
        }
        if (text.includes('cancelar') || text.includes('sair')) {
            return 'Não cobramos taxa de cancelamento! Para planos trimestral e anual, pedimos 30 dias de aviso. Plano mensal pode cancelar a qualquer momento.';
        }
        if (text.includes('estacionamento') || text.includes('carro')) {
            return 'Sim, temos estacionamento próprio gratuito para alunos, com vagas cobertas e descobertas. Também temos manobrista nos horários de pico (18h-21h).';
        }
        if (text.includes('nutri') || text.includes('dieta') || text.includes('comer')) {
            return 'Planos trimestral e anual incluem 1 consulta nutricional mensal. Plano mensal tem 30% de desconto nas consultas. Também temos workshops mensais gratuitos!';
        }
        
        return 'Ótima pergunta! Posso te ajudar com: planos e preços, horários, localização, aulas, ou marcar uma visita. O que gostaria de saber?';
    }

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;
        
        addMessage(text, true);
        input.value = '';
        
        setTimeout(() => {
            addMessage(getBotResponse(text));
        }, 800 + Math.random() * 500);
    }

    send.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    suggestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const msg = btn.dataset.msg;
            addMessage(msg, true);
            setTimeout(() => {
                addMessage(getBotResponse(msg));
            }, 800);
        });
    });
}

// ========== FORM ==========
function initForm() {
    const form = document.getElementById('cadastroForm');
    const telefone = document.getElementById('telefone');

    // Phone mask
    telefone.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        
        if (value.length > 7) {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
        } else if (value.length > 2) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length > 0) {
            value = `(${value}`;
        }
        
        e.target.value = value;
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('.form-submit');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Cadastro Enviado!';
            btn.style.background = 'linear-gradient(135deg, #00C853 0%, #39FF14 100%)';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                form.reset();
            }, 3000);
        }, 2000);
    });
}

// ========== BACK TO TOP ==========
function initBackToTop() {
    const btn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg && scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});
