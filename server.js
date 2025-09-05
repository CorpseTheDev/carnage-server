const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join_main", () => {
    socket.join("main");
  });

  socket.on("send_message", ({ chatId, content }) => {
    const msg = { chatId, content, sender: socket.id };
    io.to(chatId === "main" ? "main" : chatId).emit("new_message", msg);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("Server running on " + PORT));
