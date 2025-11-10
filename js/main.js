// --- Lógica para el Menú Hamburguesa ---

// 1. Seleccionar los dos elementos que necesitamos:
//    - El botón hamburguesa (.hamburger)
//    - El menú de navegación (.nav-menu)
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// 2. "Escuchar" cuando el usuario haga 'click' en el botón hamburguesa
hamburger.addEventListener("click", () => {
    // 3. Cuando se haga click, "alternar" (toggle) la clase 'active'
    //    en AMBOS elementos.
    //
    //    - Si no tienen la clase 'active', se la pone.
    //    - Si ya la tienen, se la quita.
    //
    //    El CSS que escribimos en el Paso 3 se encarga del resto
    //    (mostrar/ocultar el menú y animar el botón).
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// (Opcional pero recomendado)
// Cerrar el menú cuando el usuario haga click en un enlace
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    // Quitamos la clase 'active' de ambos para que se cierre el menú
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));