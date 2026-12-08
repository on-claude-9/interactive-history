const TOGGLE_BTN = document.getElementById('toggle-theme-btn');

const ROOT = document.documentElement;

// addEventListener espera a un click, y luego cambia el tema del documento al asignarle la clase "dark-theme" a body
TOGGLE_BTN.addEventListener("click", function()
    {
        document.body.classList.toggle("dark-theme");
        playSong();
    }
);