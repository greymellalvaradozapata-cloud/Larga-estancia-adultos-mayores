const contenedor = document.getElementById("contenedor-servicios");

const buscador = document.getElementById("buscar");

let servicios = [];

/* ================================
   CARGAR JSON
================================ */

fetch("servicios.json")

.then(respuesta => respuesta.json())

.then(datos => {

    servicios = datos;

    mostrarServicios(servicios);

});

/* ================================
   MOSTRAR SERVICIOS
================================ */

function mostrarServicios(lista){

    if(!contenedor) return;

    contenedor.innerHTML = "";

    lista.forEach(servicio => {

        contenedor.innerHTML += `

        <div class="tarjeta">

            <img src="${servicio.imagen}" alt="${servicio.nombre}">

            <div class="tarjeta-contenido">

                <span class="categoria">
                    ${servicio.categoria}
                </span>

                <h3>${servicio.nombre}</h3>

                <p>
                    ${servicio.descripcion}
                </p>

                <p>
                    <strong>Responsable:</strong>
                    ${servicio.responsable}
                </p>

                <button class="btn">
                    Ver detalles
                </button>

            </div>

        </div>

        `;
    });

}

/* ================================
   BUSCADOR
================================ */

if(buscador){

    buscador.addEventListener("input", () => {

        const texto = buscador.value.toLowerCase();

        const filtrados = servicios.filter(servicio =>

            servicio.nombre.toLowerCase().includes(texto) ||

            servicio.categoria.toLowerCase().includes(texto) ||

            servicio.responsable.toLowerCase().includes(texto)

        );

        mostrarServicios(filtrados);

    });

}

/* ================================
   FORMULARIO CONTACTO
================================ */

const formulario = document.getElementById("formulario");

if(formulario){

    formulario.addEventListener("submit", function(e){

        e.preventDefault();

        document.getElementById("popup").style.display = "flex";

        formulario.reset();

    });

}

/* ================================
   CERRAR POPUP
================================ */

function cerrarPopup(){

    document.getElementById("popup").style.display = "none";

}