

const readline = require("readline");
const { calcularPrecioFinal } = require("../logica/calculos");
const { guardarVideojuego, obtenerVideojuegos } = require("../datos/repositorio");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log("\n=== CATALOGO DE VIDEOJUEGOS ===");
    console.log("1. Registrar videojuego");
    console.log("2. Ver catálogo");
    console.log("3. Salir");

    rl.question("Selecciona una opción: ", opcion => {
        if (opcion === "1") {
            registrarVideojuego();
        } else if (opcion === "2") {
            mostrarCatalogo();
        } else if (opcion === "3") {
            console.log("Saliendo del sistema...");
            rl.close();
        } else {
            console.log("⚠ Opción inválida. Intente de nuevo.");
            mostrarMenu();
        }
    });
}

function registrarVideojuego() {
    rl.question("Nombre del videojuego: ", nombre => {

        if (!nombre.trim()) {
            console.log("⚠ El nombre no puede estar vacío.");
            return mostrarMenu();
        }

        rl.question("Precio base: ", precioStr => {
            let precio = parseFloat(precioStr);

            if (isNaN(precio) || precio < 0) {
                console.log("⚠ El precio debe ser un número válido y mayor o igual a 0.");
                return mostrarMenu();
            }

            let precioFinal = calcularPrecioFinal(precio);

            if (precioFinal === null) {
                console.log("⚠ Error calculando el precio final.");
                return mostrarMenu();
            }

            let guardado = guardarVideojuego(nombre.trim(), precioFinal);

            if (guardado) {
                console.log(`✅ Videojuego registrado. Precio final con IVA: $${precioFinal.toFixed(2)}`);
            }

            mostrarMenu();
        });
    });
}

function mostrarCatalogo() {
    const lista = obtenerVideojuegos();

    console.log("\n--- Catálogo de Videojuegos ---");

    if (lista.length === 0) {
        console.log("No hay videojuegos registrados.");
    } else {
        lista.forEach((v, i) => {
            console.log(`${i + 1}. ${v.nombre} - $${v.precioFinal.toFixed(2)}`);
        });
    }

    mostrarMenu();
}

mostrarMenu();
