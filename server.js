const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*'
  }
});

let dotPositions = {
  dot: { x: 200, y: 10 },
  dot2: { x: 10, y: 10 },
  dot3: { x: 400, y: 10 },
  dot4: { x: 600, y: 10 }
};

io.on('connection', socket => {
  socket.emit('init', dotPositions);

  socket.on('move', ({ dotId, x, y }) => {
    dotPositions[dotId] = { x, y };
    socket.broadcast.emit('update', { dotId, x, y });
  });
});

server.listen(3000, () => console.log('Server running on port 3000'));
