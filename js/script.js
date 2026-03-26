document.addEventListener('DOMContentLoaded', () => {
    // Hero Slider
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, 5000);

    // Testimonial Carousel is now handled by CSS animation for smooth infinite scrolling.
    // Removed old JS slider logic to prevent conflicts.

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');

            // Close other items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
        });
    });

    // Reveal on Scroll
    const reveals = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

    function checkScroll() {
        const triggerBottom = window.innerHeight * 0.85;

        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < triggerBottom) {
                reveal.classList.add('active-scroll');
            }
        });
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.height = '70px';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        } else {
            navbar.style.height = '80px';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // Parallax logic for modern feel
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const parallaxBg = document.querySelector('.benefits');
        if (parallaxBg) {
            parallaxBg.style.backgroundPositionY = (scrolled * 0.3) + 'px';
        }
    });

    // WhatsApp Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const pestType = document.getElementById('pestType').value;
            const message = document.getElementById('message').value;

            const whatsappNumber = '573128214150';
            const formattedMessage = `Hola Fumigaciones JC, mi nombre es *${name}*, mi teléfono es *${phone}*. \n\nEstoy interesado en el servicio para: *${pestType}*.\n\n*Mensaje:* ${message}`;

            const encodedMessage = encodeURIComponent(formattedMessage);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            window.open(whatsappUrl, '_blank');
        });
    }
});
