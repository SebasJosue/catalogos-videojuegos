

let videojuegos = []; 

function guardarVideojuego(nombre, precioFinal) {
    if (!nombre || precioFinal === undefined || precioFinal === null || precioFinal < 0) {
        console.log("Error: no se puede guardar un videojuego con datos inválidos.");
        return false;
    }

    videojuegos.push({
        nombre: nombre,
        precioFinal: precioFinal
    });

    return true;
}

function obtenerVideojuegos() {
    return videojuegos;
}

module.exports = { guardarVideojuego, obtenerVideojuegos };
