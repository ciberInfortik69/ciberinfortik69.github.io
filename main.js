// Obtenemos todas las tarjetas de tecnologías
const tarjetas = document.querySelectorAll(".spanData");

// Obtenemos todos los proyectos
const proyectos = document.querySelectorAll(".proyecto");

// Tecnologías seleccionadas
let filtrosActivos = [];


// CUANDO SE HACE CLICK EN UNA TECNOLOGÍA

tarjetas.forEach(tarjeta => {

    tarjeta.addEventListener("click", () => {

        // Obtenemos la tecnología
        const tecnologia = tarjeta.dataset.tech;


        // SI LA TECNOLOGÍA YA ESTÁ SELECCIONADA

        if (filtrosActivos.includes(tecnologia)) {

            // La eliminamos del array
            filtrosActivos = filtrosActivos.filter(
                tech => tech !== tecnologia
            );

            // Quitamos el efecto visual
            tarjeta.classList.remove("activo");

        }


        // SI LA TECNOLOGÍA NO ESTÁ SELECCIONADA

        else {

            // La añadimos al array
            filtrosActivos.push(tecnologia);

            // Añadimos el efecto visual
            tarjeta.classList.add("activo");

        }


        // Volvemos a filtrar los proyectos
        filtrarProyectos();

    });

});


// FUNCIÓN PARA FILTRAR LOS PROYECTOS

function filtrarProyectos() {

    proyectos.forEach(proyecto => {

        // Obtenemos las tecnologías del proyecto
        const tecnologiasProyecto = proyecto.dataset.tech
            ? proyecto.dataset.tech.split(" ")
            : [];


        // SI NO HAY FILTROS ACTIVOS

        if (filtrosActivos.length === 0) {

            // Mostramos todos los proyectos
            proyecto.style.display = "";

        }


        // SI HAY FILTROS ACTIVOS

        else {

            // El proyecto debe tener TODAS
            // las tecnologías seleccionadas
            const coincide = filtrosActivos.every(
                tecnologia =>
                    tecnologiasProyecto.includes(tecnologia)
            );


            // SI COINCIDE

            if (coincide) {

                // Mostramos el proyecto
                proyecto.style.display = "";

            }


            // SI NO COINCIDE

            else {

                // Ocultamos el proyecto
                proyecto.style.display = "none";

            }

        }

    });

}

// Ficha emergente de cada proyecto
const dialogoProyecto = document.querySelector("#proyecto-dialog");
const botonesProyecto = document.querySelectorAll("[data-project-title]");
const enlaceDescarga = document.querySelector("#dialog-download");
let botonAnterior = null;

function cerrarDialogo() {
    dialogoProyecto.close();
    botonAnterior?.focus();
}

botonesProyecto.forEach(boton => {
    boton.addEventListener("click", () => {
        botonAnterior = boton;
        document.querySelector("#dialog-title").textContent = boton.dataset.projectTitle;
        document.querySelector("#dialog-description").textContent = boton.dataset.projectDescription;
        document.querySelector("#dialog-tech").textContent = boton.dataset.projectTech;

        if (boton.dataset.projectFile) {
            enlaceDescarga.href = boton.dataset.projectFile;
            enlaceDescarga.textContent = boton.dataset.projectFileLabel || "Descargar";
            enlaceDescarga.hidden = false;
        } else {
            enlaceDescarga.hidden = true;
            enlaceDescarga.removeAttribute("href");
        }

        dialogoProyecto.showModal();
    });
});

dialogoProyecto.querySelectorAll(".dialog-cerrar, .dialog-cerrar-secundario").forEach(boton => {
    boton.addEventListener("click", cerrarDialogo);
});

dialogoProyecto.addEventListener("click", evento => {
    if (evento.target === dialogoProyecto) cerrarDialogo();
});
