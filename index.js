const peliculas = [
    "Interstellar",
    "Batman",
    "Avatar",
    "Titanic",
    "Gladiador"
];

const contenedor = document.getElementById("contenedorPeliculas");

peliculas.forEach(pelicula => {
    const div = document.createElement("div");
    div.classList.add("caja");
    div.textContent = pelicula;
    contenedor.appendChild(div);
});

const boton = document.getElementById("btnCantidad");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {
    resultado.textContent =
        `Hay ${peliculas.length} películas disponibles`;
});