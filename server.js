const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Hacer que la carpeta 'public' sea accesible
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('Jugador conectado:', socket.id);

    // Por ahora, todos entran a la misma sala 'general'
    socket.join('sala-1');

    // Escuchar preguntas
    socket.on('enviar_pregunta', (msg) => {
        io.to('sala-1').emit('recibir_pregunta', {
            id: socket.id,
            texto: msg
        });
    });

    // Escuchar respuestas (Sí/No)
    socket.on('enviar_respuesta', (res) => {
        io.to('sala-1').emit('recibir_respuesta', res);
    });

    socket.on('disconnect', () => {
        console.log('Jugador desconectado');
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});