// 1. CONEXIÓN Y VARIABLES (Pon esto al principio)
const socket = io(); 
const gameBoard = document.getElementById('game-board');
const chatHistory = document.getElementById('chat-history');

// 2. LISTA DE PERSONAJES (Lo que ya tenías)
const personajes = [
    { nombre: "Jorge", imagen: "https://via.placeholder.com/100" },
    { nombre: "Maria", imagen: "https://via.placeholder.com/100" },
    { nombre: "Lucas", imagen: "https://via.placeholder.com/100" },
    { nombre: "Lucia", imagen: "https://via.placeholder.com/100" },
    { nombre: "Elena", imagen: "https://via.placeholder.com/100" },
    { nombre: "Roberto", imagen: "https://via.placeholder.com/100" }
];

// 3. LÓGICA DEL TABLERO (Tu función crearTablero)
function crearTablero() {
    gameBoard.innerHTML = ''; // Limpiamos por si acaso
    personajes.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${p.imagen}" alt="${p.nombre}">
            <p>${p.nombre}</p>
        `;
        
        card.addEventListener('click', () => {
            card.classList.toggle('eliminated');
        });
        
        gameBoard.appendChild(card);
    });
}

// 4. COMUNICACIÓN CON EL SERVIDOR (Lo nuevo)
function enviarPregunta(texto) {
    socket.emit('enviar_pregunta', texto);
}

// Escuchar preguntas que llegan del servidor
socket.on('recibir_pregunta', (data) => {
    const p = document.createElement('p');
    // Si el ID es el mío, pongo "Yo:", si no, "Oponente:"
    const emisor = data.id === socket.id ? "Tú" : "Oponente";
    p.innerHTML = `<strong>${emisor}:</strong> ${data.texto}`;
    chatHistory.appendChild(p);
    
    // Auto-scroll al final del chat
    chatHistory.scrollTop = chatHistory.scrollHeight;

    if (data.id !== socket.id) {
        console.log("Te han preguntado algo...");
        // Aquí podrías habilitar botones de Sí/No
    }
});

// 5. INICIALIZACIÓN
crearTablero();