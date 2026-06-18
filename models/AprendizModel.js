class AprendizModel {
    constructor() {
        this.aprendices = [];
    }

    // Se expanden los parámetros para incluir los nuevos campos
    agregar(documento, nombre, email, telefono, programa, ficha) {
        const aprendiz = {
            documento: documento,
            nombre: nombre,
            email: email,
            telefono: telefono,
            programa: programa,
            ficha: ficha
        };
        this.aprendices.push(aprendiz);
    }

    obtenerTodos() {
        return this.aprendices;
    }

    eliminar(indice) {
        this.aprendices.splice(indice, 1);
    }

    // Nueva función para modificar los datos de un aprendiz existente
    actualizar(indice, documento, nombre, email, telefono, programa, ficha) {
        if (this.aprendices[indice]) {
            this.aprendices[indice] = { documento, nombre, email, telefono, programa, ficha };
        }
    }
}