document.addEventListener("DOMContentLoaded", function() {
    const toggles = document.querySelectorAll(".submenu-toggle");

    toggles.forEach(toggle => {
        toggle.addEventListener("click", function(event) {
            event.preventDefault();
            const targetId = this.getAttribute("data-target");
            const submenu = document.getElementById(targetId);
            
            // Cierra todos los demás submenús antes de abrir el actual
            document.querySelectorAll(".submenu").forEach(sub => {
                if (sub !== submenu) {
                    sub.style.display = "none";
                }
            });

            // Alternar el submenú seleccionado
            submenu.style.display = (submenu.style.display === "block") ? "none" : "block";
        });
    });
});
