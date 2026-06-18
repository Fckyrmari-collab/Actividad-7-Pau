const modelo = new AprendizModel();
const vista = new AprendizView();
const controlador = new AprendizController(modelo, vista);

// Evento del botón registrar / guardar cambios
document.getElementById("btnagregar").addEventListener("click", () => {
    const documento = document.getElementById("documento").value.trim();
    const nombre = document.getElementById("txtnombre").value.trim();
    const email = document.getElementById("txtemail").value.trim();
    const telefono = document.getElementById("txttelefono").value.trim();
    const programa = document.getElementById("txtprograma").value.trim();
    const ficha = document.getElementById("txtficha").value.trim();

    // Verificamos si el botón tiene guardado un índice para editar
    const btnAgregar = document.getElementById("btnagregar");
    const indiceEditar = btnAgregar.getAttribute("data-indice-editar");

    // Enviamos todos los datos recopilados al controlador
    controlador.guardarAprendiz(
        documento, 
        nombre, 
        email, 
        telefono, 
        programa, 
        ficha, 
        indiceEditar !== null ? parseInt(indiceEditar) : null
    );
});

// Evento extra para el botón limpiar manualmente el formulario
document.getElementById("btnlimpiar").addEventListener("click", () => {
    vista.limpiarFormulario();
});