require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');


const app = express();
const port = process.env.PORT || 5001;
const corsOrigin = process.env.CORS_ORIGIN || '*';


app.use(cors({ origin: corsOrigin }));
app.get('/', (req, res) => res.send('WebRTC signaling server running'));


const server = http.createServer(app);
const io = new Server(server, {
cors: {
origin: corsOrigin,
methods: ['GET', 'POST']
}
});


// Room -> Set of socket ids (optional bookkeeping)
const rooms = {};

io.on('connection', (socket) => {
console.log('Socket connected:', socket.id);


socket.on('join-room', ({ roomId }) => {
console.log(`${socket.id} join-room ${roomId}`);
socket.join(roomId);


// keep track
rooms[roomId] = rooms[roomId] || new Set();
// send existing participants to the joining user
const participants = Array.from(rooms[roomId]);


// tell existing users about new user
socket.to(roomId).emit('user-joined', { userId: socket.id });


// add this user to the room set
rooms[roomId].add(socket.id);


// send list of existing participants back to the newly joined client
socket.emit('all-participants', { participants });
});


socket.on('offer', ({ to, offer }) => {
io.to(to).emit('offer', { from: socket.id, offer });
});


socket.on('answer', ({ to, answer }) => {
io.to(to).emit('answer', { from: socket.id, answer });
});


socket.on('ice-candidate', ({ to, candidate }) => {
io.to(to).emit('ice-candidate', { from: socket.id, candidate });
});


socket.on('leave-room', ({ roomId }) => {
socket.leave(roomId);
if (rooms[roomId]) {
rooms[roomId].delete(socket.id);
socket.to(roomId).emit('user-left', { userId: socket.id });
}
});
socket.on('disconnect', () => {
console.log('Socket disconnected:', socket.id);
// remove from all rooms
for (const roomId of Object.keys(rooms)) {
if (rooms[roomId].has(socket.id)) {
rooms[roomId].delete(socket.id);
socket.to(roomId).emit('user-left', { userId: socket.id });
}
}
});
});


server.listen(port, () => console.log(`Signaling server listening on ${port}`));