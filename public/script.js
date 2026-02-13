const gameBoard = document.getElementById('game-board');

// Lista de personajes de prueba
const personajes = [
    { nombre: "Jorge", imagen: "https://via.placeholder.com/100" },
    { nombre: "Maria", imagen: "https://via.placeholder.com/100" },
    { nombre: "Lucas", imagen: "https://via.placeholder.com/100" },
    { nombre: "Lucia", imagen: "https://via.placeholder.com/100" },
    { nombre: "Elena", imagen: "https://via.placeholder.com/100" },
    { nombre: "Roberto", imagen: "https://via.placeholder.com/100" }
];

// Función para dibujar el tablero
function crearTablero() {
    personajes.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${p.imagen}" alt="${p.nombre}">
            <p>${p.nombre}</p>
        `;
        
        // Al hacer clic, se tacha el personaje
        card.addEventListener('click', () => {
            card.classList.toggle('eliminated');
        });
        
        gameBoard.appendChild(card);
    });
}

crearTablero();