class AprendizView {
    mostrarlistado(lista) {
        let tabla = document.getElementById("tablaaprendices");
        tabla.innerHTML = "";

        lista.forEach((aprendiz, indice) => {
            tabla.innerHTML += `
                <tr>
                    <td>${aprendiz.documento}</td>
                    <td>${aprendiz.nombre}</td>
                    <td>${aprendiz.email}</td>
                    <td>${aprendiz.telefono}</td>
                    <td>${aprendiz.programa}</td>
                    <td>${aprendiz.ficha}</td>
                    <td>
                        <button onclick="controlador.cargarFormularioEditar(${indice})">Editar</button>
                        <button onclick="controlador.eliminarAprendiz(${indice})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    }

    // Limpia todas las cajas de texto del formulario
    limpiarFormulario() {
        document.getElementById("documento").value = "";
        document.getElementById("txtnombre").value = "";
        document.getElementById("txtemail").value = "";
        document.getElementById("txttelefono").value = "";
        document.getElementById("txtprograma").value = "";
        document.getElementById("txtficha").value = "";
        
        // Restaurar el botón a modo Registro ordinario
        const btn = document.getElementById("btnagregar");
        btn.textContent = "REGISTRAR";
        btn.removeAttribute("data-indice-editar");
    }

    // Pone los datos de un aprendiz en los inputs para poder editarlos
    cargarFormulario(aprendiz, indice) {
        document.getElementById("documento").value = aprendiz.documento;
        document.getElementById("txtnombre").value = aprendiz.nombre;
        document.getElementById("txtemail").value = aprendiz.email;
        document.getElementById("txttelefono").value = aprendiz.telefono;
        document.getElementById("txtprograma").value = aprendiz.programa;
        document.getElementById("txtficha").value = aprendiz.ficha;

        // Cambiar el botón para indicar que estamos editando
        const btn = document.getElementById("btnagregar");
        btn.textContent = "GUARDAR CAMBIOS";
        btn.setAttribute("data-indice-editar", indice);
    }
}