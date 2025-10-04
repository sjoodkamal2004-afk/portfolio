document.addEventListener("DOMContentLoaded", function() {
    const about = document.querySelector('.about-container');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                about.classList.add('show');
                observer.unobserve(about); // توقف المراقبة بعد ظهور العنصر
            }
        });
    });

    observer.observe(about);
});