class AprendizController {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    guardarAprendiz(documento, nombre, email, telefono, programa, ficha, indiceEditar) {
        // 1. Validación de campos vacíos
        if (!documento || !nombre || !email || !telefono || !programa || !ficha) {
            alert("Todos los campos son obligatorios.");
            return;
        }

        // 2. Validación de formato de correo electrónico (Regex)
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert("Por favor, ingrese un correo electrónico válido.");
            return;
        }

        // 3. Decidir si se agrega o se edita
        if (indiceEditar !== null && indiceEditar !== undefined) {
            this.modelo.actualizar(indiceEditar, documento, nombre, email, telefono, programa, ficha);
            alert("Aprendiz actualizado con éxito.");
        } else {
            this.modelo.agregar(documento, nombre, email, telefono, programa, ficha);
            alert("Aprendiz registrado con éxito.");
        }

        // 4. Actualizar la interfaz y limpiar
        this.actualizarVista();
        this.vista.limpiarFormulario();
    }

    cargarFormularioEditar(indice) {
        const aprendiz = this.modelo.obtenerTodos()[indice];
        if (aprendiz) {
            this.vista.cargarFormulario(aprendiz, indice);
        }
    }

    eliminarAprendiz(indice) {
        // Confirmación nativa antes de proceder al borrado
        const confirmar = confirm("¿Está seguro de que desea eliminar a este aprendiz?");
        if (confirmar) {
            this.modelo.eliminar(indice);
            this.actualizarVista();
            this.vista.limpiarFormulario(); // Por si estaba editando el mismo elemento
        }
    }

    actualizarVista() {
        const lista = this.modelo.obtenerTodos();
        this.vista.mostrarlistado(lista);
    }
}