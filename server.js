const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// --- VARIABLES GLOBALES ---
const listaPersonajes = ["Jorge", "Maria", "Lucas", "Lucia", "Elena", "Roberto"];
let jugadoresEnSala = [];
let elecciones = {}; 

io.on('connection', (socket) => {
    console.log('Jugador conectado:', socket.id);
    jugadoresEnSala.push(socket.id);
    socket.join('sala-1');

    // Selección manual del personaje
    socket.on('seleccionar_mi_personaje', (nombre) => {
        elecciones[socket.id] = nombre;
        console.log(`Jugador ${socket.id} eligió a: ${nombre}`);

        if (Object.keys(elecciones).length === 2) {
            io.to('sala-1').emit('partida_lista');
        }
    });

    socket.on('enviar_pregunta', (msg) => {
        io.to('sala-1').emit('recibir_pregunta', { id: socket.id, texto: msg });
    });

    socket.on('enviar_respuesta', (res) => {
        io.to('sala-1').emit('recibir_respuesta', res);
    });

    socket.on('intento_adivinar', (intento) => {
        io.to('sala-1').emit('resultado_adivinanza', {
            idEmisor: socket.id,
            intento: intento
        });
    });

    socket.on('disconnect', () => {
        delete elecciones[socket.id];
        jugadoresEnSala = jugadoresEnSala.filter(id => id !== socket.id);
        console.log('Jugador desconectado');
    });
});

const PORT = 3000;
server.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));