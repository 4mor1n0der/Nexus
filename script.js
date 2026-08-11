        // 1. Lógica SPA de Troca de Seções
        function switchSection(sectionId) {
            // Selecionar todas as seções SPA
            const sections = document.querySelectorAll('.spa-section');
            sections.forEach(sec => {
                sec.classList.remove('active');
            });

            // Ativar a seção alvo
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            // Atualizar links ativos do menu
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('active-link');
                if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(sectionId)) {
                    link.classList.add('active-link');
                }
            });

            // Fechar menu mobile se estiver aberto
            const navMenu = document.getElementById('navMenu');
            if (navMenu.classList.contains('mobile-active')) {
                navMenu.classList.remove('mobile-active');
            }

            // Scroll suave até o topo da página
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // 2. Menu Hamburger Mobile
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');

        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-active');
        });

        // 3. Filtro Interativo do Portfólio
        function filterPortfolio(category) {
            // Atualizar botões
            const filterBtns = document.querySelectorAll('.filter-btn');
            filterBtns.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            // Filtrar itens
            const items = document.querySelectorAll('.portfolio-item');
            items.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }

        // 4. Submissão do Formulário de Orçamento (SPA Mock)
        function handleFormSubmit(e) {
            e.preventDefault();
            const form = document.getElementById('quoteForm');
            const successMsg = document.getElementById('formSuccess');

            form.style.display = 'none';
            successMsg.style.display = 'block';
        }

        // 5. Carrossel de imagens
        const carousel = document.querySelector('.carousel');

        if (carousel) {
            const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
            const prevButton = carousel.querySelector('.carousel-btn.prev');
            const nextButton = carousel.querySelector('.carousel-btn.next');
            let currentSlide = 0;

            function showSlide(index) {
                slides[currentSlide].classList.remove('active');
                slides[currentSlide].setAttribute('aria-hidden', 'true');
                currentSlide = (index + slides.length) % slides.length;
                slides[currentSlide].classList.add('active');
                slides[currentSlide].setAttribute('aria-hidden', 'false');
            }

            prevButton.addEventListener('click', () => showSlide(currentSlide - 1));
            nextButton.addEventListener('click', () => showSlide(currentSlide + 1));

            setInterval(() => {
                if (!document.hidden) showSlide(currentSlide + 1);
            }, 5000);
        }
