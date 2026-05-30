const peliculas = [
    { nombre: "Batman", categoria: "Accion" },
    { nombre: "Gladiador", categoria: "Accion" },
    { nombre: "Avatar", categoria: "Ciencia Ficcion" },
    { nombre: "Interstellar", categoria: "Ciencia Ficcion" },
    { nombre: "Titanic", categoria: "Drama" },
    { nombre: "Rocky", categoria: "Drama" }
];

const contenedor = document.getElementById("contenedorListado");

function mostrarPeliculas(lista) {

    contenedor.innerHTML = "";

    lista.forEach(pelicula => {

        const div = document.createElement("div");

        div.classList.add("caja");

        div.textContent =
            `${pelicula.nombre} - ${pelicula.categoria}`;

        contenedor.appendChild(div);
    });
}

mostrarPeliculas(peliculas);

document.getElementById("btnTodos")
.addEventListener("click", () => {
    mostrarPeliculas(peliculas);
});

document.getElementById("btnAccion")
.addEventListener("click", () => {

    const accion =
        peliculas.filter(
            pelicula => pelicula.categoria === "Accion"
        );

    mostrarPeliculas(accion);
});