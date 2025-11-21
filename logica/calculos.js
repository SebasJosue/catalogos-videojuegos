

const IVA = 0.12;

function calcularPrecioFinal(precio) {
    if (isNaN(precio) || precio < 0) {
        return null; 
    }
    return precio + (precio * IVA);
}

module.exports = { calcularPrecioFinal };
