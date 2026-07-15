const http = require('http');
const { Server } = require("socket.io");
require('dotenv').config();

const app = require('./app');
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '192.168.1.104',
  },
});

io.on("connection", (socket) => {
  console.log("Client Connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client Disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on origin:${PORT}`);
});