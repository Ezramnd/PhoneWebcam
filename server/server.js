const http = require("http");
const https = require('https');
const { Server } = require("socket.io");
require('dotenv').config();

const app = require('./app');
const sslOptions = require('./config/https');
const httpserver = http.createServer(app);
const httpsServer = https.createServer(sslOptions, app);

const io = new Server(httpsServer, {
  cors: {
    origin: '*',
  },
});

io.on("connection", (socket) => {
  console.log("Client Connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client Disconnected:", socket.id);
  });
});

const PORT = process.env.HTTP_PORT || 3000;
const HTTPS_PORT = process.env.HTTPS_PORT || 3443;

httpserver.listen(PORT, () => {
  console.log(`HTTP Server:${PORT}`);
});

httpsServer.listen(HTTPS_PORT, () => {
  console.log(`HTTPS Server:${HTTPS_PORT}`);
});

