const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("Client connected");
  ws.send("✅ Connected to admin dashboard");

  ws.on("message", (msg) => {
    console.log("Message:", msg);

    // Send to all clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    });
  });
});

server.listen(process.env.PORT || 3000, () => {
  console.log("WebSocket server running on port 3000");
});
