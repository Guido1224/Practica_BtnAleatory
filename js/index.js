// Array con los nombres y apellidos (solo primer nombre y primer apellido)
const nombres = [
    "Alba Monje",
    "Arteaga Melendez",
    "Beyuma Vaca",
    "Gonzales Rojas",
    "Mamani Cocarico",
    "Mosqueira Cayo",
    "Mendoza Chavez",
    "Ramírez Duran",
    "Rodríguez Oliver",
    "Rojas Habu",
    "Saucedo Soto",
    "Sendoya Alvarez",
    "Tarqui Quispe",
    "Tito Gironda",
    "Velarde Rodriguez",
    "Villarroel Cespedes"
];

// Función para mezclar el array de manera aleatoria (Fisher-Yates Shuffle)
function mezclarArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; // Intercambiar los elementos
    }
    return array;
}

// Mezclar los nombres al inicio
const nombresMezclados = mezclarArray([...nombres]);

// Función para mostrar los nombres en orden
let index = 0;  // Índice para recorrer el array de nombres mezclados
const generateBtn = document.getElementById('generateBtn');
const namesContainer = document.getElementById('names');

// Escuchar el evento de clic en el botón
generateBtn.addEventListener('click', function () {
    if (index < nombresMezclados.length) {
        // Crear un nuevo elemento para mostrar el nombre
        const nombreElement = document.createElement('div');
        nombreElement.textContent = `${index + 1}. ${nombresMezclados[index]}`;
        nombreElement.classList.add('p-2', 'border', 'rounded');  // Agregar algo de estilo

        // Agregar el nuevo nombre al contenedor
        namesContainer.appendChild(nombreElement);

        // Aumentar el índice
        index++;
    } else {
        alert("¡Todos los nombres han sido mostrados!");
    }
});
