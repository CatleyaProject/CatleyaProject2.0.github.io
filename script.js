document.querySelectorAll(".infite-text").forEach(franja => {

    const grupo = franja.querySelector(".text-group");

    if (!grupo) return;

    // Repite las frases hasta cubrir el ancho de la pantalla
    while (grupo.scrollWidth < window.innerWidth) {
        grupo.innerHTML += grupo.innerHTML;
    }

    // Duplica el grupo para generar el movimiento infinito
    franja.appendChild(grupo.cloneNode(true));

});// ================= VISOR DE PRODUCTOS =================

const modal = document.getElementById("visorModal");

const precio = document.getElementById("visorPrecio");
const imagen = document.getElementById("imagenActual");

const cerrar = document.getElementById("cerrarVisor");
const anterior = document.getElementById("imagenAnterior");
const siguiente = document.getElementById("imagenSiguiente");

let imagenesProducto = [];
let indiceImagen = 0;


// ABRIR PRODUCTO

document.querySelectorAll(".producto-visor").forEach(producto => {

    producto.addEventListener("click", () => {

        precio.textContent = producto.dataset.price;

        imagenesProducto = JSON.parse(producto.dataset.images);

        indiceImagen = 0;

        actualizarImagen();

        modal.classList.add("activo");

        document.body.style.overflow = "hidden";

    });

});


// ACTUALIZAR IMAGEN

function actualizarImagen() {

    imagen.src = imagenesProducto[indiceImagen];

}


// IMAGEN ANTERIOR

anterior.addEventListener("click", () => {

    indiceImagen--;

    if (indiceImagen < 0) {
        indiceImagen = imagenesProducto.length - 1;
    }

    actualizarImagen();

});


// IMAGEN SIGUIENTE

siguiente.addEventListener("click", () => {

    indiceImagen++;

    if (indiceImagen >= imagenesProducto.length) {
        indiceImagen = 0;
    }

    actualizarImagen();

});


// CERRAR VISOR

function cerrarVisor() {

    modal.classList.remove("activo");

    document.body.style.overflow = "";

}

cerrar.addEventListener("click", cerrarVisor);


// CERRAR CON ESCAPE

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {
        cerrarVisor();
    }

    if (!modal.classList.contains("activo")) return;

    if (e.key === "ArrowRight") {
        siguiente.click();
    }

    if (e.key === "ArrowLeft") {
        anterior.click();
    }

});