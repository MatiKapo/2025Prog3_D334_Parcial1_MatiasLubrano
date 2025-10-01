/*
array de frutas
*/
const frutasTienda = [
    {id: 1, nombre: "anana", precio: 120, ruta_img: "./img/anana.jpg"},
    {id: 2, nombre: "arandano", precio: 80, ruta_img: "./img/arandano.jpg"},
    {id: 3, nombre: "banana", precio: 100, ruta_img: "./img/banana.jpg"},
    {id: 4, nombre: "frambuesa", precio: 90, ruta_img: "./img/frambuesa.png"},
    {id: 5, nombre: "frutilla", precio: 150, ruta_img: "./img/frutilla.jpg"},
    {id: 6, nombre: "kiwi", precio: 200, ruta_img: "./img/kiwi.jpg"},
    {id: 7, nombre: "mandarina", precio: 300, ruta_img: "./img/mandarina.jpg"},
    {id: 8, nombre: "manzana", precio: 280, ruta_img: "./img/manzana.jpg"},
    {id: 9, nombre: "naranja", precio: 130, ruta_img: "./img/naranja.jpg"},
    {id: 10, nombre: "pera", precio: 220, ruta_img: "./img/pera.jpg"},
    {id: 11, nombre: "pomelo-amarillo", precio: 70, ruta_img: "./img/pomelo-amarillo.jpg"},
    {id: 12, nombre: "pomelo-rojo", precio: 250, ruta_img: "./img/pomelo-rojo.jpg"},
    {id: 13, nombre: "sandia", precio: 180, ruta_img: "./img/sandia.jpg"}
];

/*
variables
*/

const barraNav = document.getElementById("barra-nav");
const contenedorProductos = document.getElementById("contenedor-productos");
const contenedorCarrito = document.getElementById("contenedor-carrito");
const barraBusqueda = document.getElementById("barra-busqueda");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const botonOrdenNombre = document.getElementById("ordenar-nombre");
const botonOrdenPrecio = document.getElementById("ordenar-precio");
const botonVaciarCarrito = document.getElementById("vaciar-carrito");

let carrito = [];



/* aca simplemente vacio la lista, usando el = [] */

function vaciarCarrito() {
    carrito = [];
    mostrarCarrito();
    
}


/* aca primero hago una copia de la lista, asi no modifico la original, y una vez hecha toda la nueva lista ordenada, muestro esa misma lista */

function ordenarPorNombre() {
    const frutasOrdenadas = frutasTienda.slice(); 
    frutasOrdenadas.sort(function(a, b) {
        if (a.nombre < b.nombre) return -1;
        if (a.nombre > b.nombre) return 1;
        return 0;
    });
    mostrarFrutas(frutasOrdenadas);
}

/* y bueno aca lo mismo pero comparando el precio */

function ordenarPorPrecio() {
    const frutasOrdenadas = frutasTienda.slice(); 
    frutasOrdenadas.sort(function(a, b) {
        return a.precio - b.precio;
    });
    mostrarFrutas(frutasOrdenadas);
}

function imprimirDatosAlumno() {
    const alumno = {
        dni: "45065027",
        nombre: "Matias",
        apellido: "Lubrano"
    };

    console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} - DNI: ${alumno.dni}`);
    barraNav.innerHTML = `<p>${alumno.nombre} ${alumno.apellido}</p>`;
}


/* funcion que muestra el listado de frutas, con la estructura HTML dentro de la misma funcion*/

function mostrarFrutas(array) {
    let htmlFrutas = "";

    array.forEach(fruta => {
        htmlFrutas += `
        <div class="card-producto">
            <img src="${fruta.ruta_img}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>${fruta.precio}$</p>
            <button onclick="agregarAlCarrito(${fruta.id})">Agregar al carrito</button>
        </div>
        `;
    });

    contenedorProductos.innerHTML = htmlFrutas;
}


/* lo convierte a minuscula para evitar errores al realizar la busqueda, y despues muestra las frutas que cumplen con el filtro*/

function filtrarFrutas() {
    let valorBusqueda = barraBusqueda.value.toLowerCase();

    let frutasFiltradas = frutasTienda.filter(fruta => {
        return fruta.nombre.toLowerCase().includes(valorBusqueda);
    });

    mostrarFrutas(frutasFiltradas);
}


/* recibe la fruta seleccionada y la agrega al carrito*/

function agregarAlCarrito(idFruta) {
    const frutaSeleccionada = frutasTienda.find(fruta => fruta.id === idFruta);
    carrito.push(frutaSeleccionada);
    mostrarCarrito();
    
}


/* aca creo los botones y hago que al agregar o quitar algun producto, se vuelva a llamar a la funcion de mostrar carrito para que los datos se vean actualizados*/

function mostrarCarrito() {
    let htmlCarrito = "<ul>";

    carrito.forEach((fruta, index) => {
        htmlCarrito += `
        <li class="bloque-item">
            <p class="nombre-item">${fruta.nombre} - ${fruta.precio}$</p>
            <button class="boton-eliminar" onclick="eliminarProducto(${index})">Eliminar</button>
        </li>
        `;
    });

    htmlCarrito += "</ul>";
    contenedorCarrito.innerHTML = htmlCarrito;
    actualizarContadorYTotal();
}

function eliminarProducto(indice) {
    carrito.splice(indice, 1);
    mostrarCarrito();
}


/* aca para que quede mejor puse que si la cantidad de productos es 0 o mas de 1, muestra "productos". y si es solo un producto muestra "producto"*/

function actualizarContadorYTotal() {

    contadorCarrito.innerText = `Carrito: ${carrito.length} producto${carrito.length !== 1 ? "s" : ""}`;

    /* y aca basicamente hace que no se muestre el total a menos que el mismo total sea mayor que 0 */

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = "";
        totalCarrito.innerHTML = "";
    } else {
        let total = 0;
        for (let i = 0; i < carrito.length; i++) {
            total += carrito[i].precio;
        }
        totalCarrito.innerHTML = `<h2>Total: ${total}$</h2>`;
    }
}



/* aca agrego mis funciones en el init, asi como los escuchadores de eventos, para que se activen al hacer click encima */

function init() {

    imprimirDatosAlumno();
    mostrarFrutas(frutasTienda);

    barraBusqueda.addEventListener("input", filtrarFrutas);
    botonOrdenNombre.addEventListener("click", ordenarPorNombre);
    botonOrdenPrecio.addEventListener("click", ordenarPorPrecio);
    botonVaciarCarrito.addEventListener("click", vaciarCarrito);
}
init();
