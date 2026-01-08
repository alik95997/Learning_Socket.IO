import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT"],
  },
});
let messages = [];
io.on("connection", (socket) => {
  console.log(`A user is connected ${socket.id}`);
  socket.on("chat message", (msg) => {
    console.log("new message arrived", msg);
    io.emit("chat message", msg);
  });
});
app.get("/", (req, res) => {
  res.send("hello");
});
server.listen(5000, () => {
  console.log("http://localhost:5000");
});
