document.addEventListener('DOMContentLoaded', () => {
    
    // Плавний скрол для якірних посилань
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // 1. Запобігаємо стандартній поведінці
            e.preventDefault();
            
            // 2. Отримуємо ID секції (наприклад, #castle)
            const targetId = link.getAttribute('href');
            
            // 3. Знаходимо саму секцію на сторінці
            const targetSection = document.querySelector(targetId);
            
            // 4. Плавно скролимо до неї
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // (Опціонально) Можна додати анімацію для хедера при скролі
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(18, 18, 18, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
        } else {
            header.style.backgroundColor = 'rgba(18, 18, 18, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

});