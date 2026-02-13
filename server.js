const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
    console.log('Un jugador se ha conectado:', socket.id);

    // Unirse a una sala específica (ej: "sala-123")
    socket.on('join_room', (roomId) => {
        socket.join(roomId);
        console.log(`Jugador unido a la sala: ${roomId}`);
    });

    // Escuchar cuando un jugador hace una pregunta
    socket.on('enviar_pregunta', (data) => {
        // data contiene { roomId, pregunta }
        socket.to(data.roomId).emit('recibir_pregunta', data.pregunta);
    });

    // Escuchar la respuesta (Sí/No)
    socket.on('enviar_respuesta', (data) => {
        // data contiene { roomId, respuesta }
        socket.to(data.roomId).emit('recibir_respuesta', data.respuesta);
    });

    // Acción de Adivinar
    socket.on('intento_adivinar', (data) => {
        // Aquí usaríamos la lógica de comparación que hicimos antes
        socket.to(data.roomId).emit('resultado_adivinanza', data);
    });
});

server.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
