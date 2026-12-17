/* ==========================================================
   SPORTZONE | JavaScript principal
   Gestiona el menú móvil, el botón superior y el mini-test.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Menú de navegación para móviles.
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.textContent = isOpen ? "Cerrar ✕" : "Menú ☰";
        });
    }

    // Muestra el botón "volver arriba" cuando se desplaza la página.
    const backTop = document.querySelector(".back-top");
    if (backTop) {
        window.addEventListener("scroll", () => {
            backTop.classList.toggle("visible", window.scrollY > 350);
        });
        backTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Mini-test interactivo sobre cultura deportiva.
    const quizButtons = document.querySelectorAll("[data-answer]");
    const feedback = document.querySelector("#quiz-feedback");

    quizButtons.forEach((button) => {
        button.addEventListener("click", () => {
            if (!feedback) return;
            const isCorrect = button.dataset.answer === "correct";
            feedback.textContent = isCorrect
                ? "¡Correcto! Has acertado. 🏆"
                : "No es esa respuesta. ¡Prueba otra vez!";
            feedback.style.color = isCorrect ? "#15966a" : "#b54735";
        });
    });

    // Actualiza automáticamente el año del copyright.
    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = new Date().getFullYear();
    });
});
