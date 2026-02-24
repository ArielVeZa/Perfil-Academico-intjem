// Menú hamburguesa
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
    nav.style.display = nav.style.display === "block" ? "none" : "block";
});

// Botón volver arriba
const btn = document.getElementById("btnArriba");

window.onscroll = function() {
    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

btn.onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
};

// Botón saludo
function saludo(){
    alert("Bienvenido a mi Portafolio Profesional 🚀");
}