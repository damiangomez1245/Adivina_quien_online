const socket = io(); 
const gameBoard = document.getElementById('game-board');
const chatHistory = document.getElementById('chat-history');

let miPersonajeSecreto = ""; 
let etapaSeleccion = true; 

const personajes = [
    { nombre: "Jorge", imagen: "https://via.placeholder.com/100" },
    { nombre: "Maria", imagen: "https://via.placeholder.com/100" },
    { nombre: "Lucas", imagen: "https://via.placeholder.com/100" },
    { nombre: "Lucia", imagen: "https://via.placeholder.com/100" },
    { nombre: "Elena", imagen: "https://via.placeholder.com/100" },
    { nombre: "Roberto", imagen: "https://via.placeholder.com/100" }
];

// --- 1. LÓGICA DEL TABLERO ---
function crearTablero() {
    gameBoard.innerHTML = ''; 
    personajes.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `<img src="${p.imagen}" alt="${p.nombre}"><p>${p.nombre}</p>`;
        
        card.addEventListener('click', () => {
            if (etapaSeleccion) {
                miPersonajeSecreto = p.nombre;
                document.getElementById('secret-name').textContent = miPersonajeSecreto;
                socket.emit('seleccionar_mi_personaje', p.nombre);
                etapaSeleccion = false; 
                alert("Personaje fijado: " + p.nombre + ". ¡A jugar!");
            } else {
                card.classList.toggle('eliminated');
            }
        });
        gameBoard.appendChild(card);
    });
}

// --- 2. COMUNICACIÓN (PREGUNTAS Y RESPUESTAS) ---
function enviarPregunta(texto) {
    socket.emit('enviar_pregunta', texto);
}

function responder(respuesta) {
    socket.emit('enviar_respuesta', {
        texto: respuesta,
        emisorId: socket.id
    });
    document.getElementById('response-controls').style.display = 'none';
}

// --- 3. EVENTOS DE SOCKET ---
socket.on('recibir_pregunta', (data) => {
    const p = document.createElement('p');
    const emisor = data.id === socket.id ? "Tú" : "Oponente";
    p.innerHTML = `<strong>${emisor}:</strong> ${data.texto}`;
    chatHistory.appendChild(p);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    // Mostrar controles de respuesta si la pregunta es del otro
    if (data.id !== socket.id) {
        document.getElementById('response-controls').style.display = 'block';
    }
});

socket.on('recibir_respuesta', (data) => {
    const p = document.createElement('p');
    const emisor = data.emisorId === socket.id ? "Tú respondiste" : "Oponente respondió";
    p.innerHTML = `<strong style="color: #ffc107;">${emisor}: ${data.texto}</strong>`;
    chatHistory.appendChild(p);
    chatHistory.scrollTop = chatHistory.scrollHeight;
});

// --- 4. LÓGICA DE ADIVINAR ---
function limpiarTexto(texto) {
    return texto.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

document.getElementById('btn-guess').addEventListener('click', () => {
    const input = document.getElementById('guess-input');
    if(input.value) {
        socket.emit('intento_adivinar', input.value);
        input.value = "";
    }
});

socket.on('resultado_adivinanza', (data) => {
    const intento = limpiarTexto(data.intento);
    const respuestaCorrecta = limpiarTexto(miPersonajeSecreto);

    if (data.idEmisor !== socket.id) {
        if (intento === respuestaCorrecta) {
            alert("¡GAME OVER! El oponente adivinó que eres " + miPersonajeSecreto);
        } else {
            alert("¡El oponente falló! Dijo: " + data.intento);
        }
    } else {
        alert("Adivinanza enviada: " + data.intento);
    }
});

// Inicializar
crearTablero();