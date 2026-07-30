require("dotenv").config();

const http = require("http");

const app = require("./app");

const  connectDB  = require("./config/db");

const server = http.createServer(app);

const { Server } = require("socket.io");

const io = new Server(server);

global.io = io;

connectDB();

io.on("connection", (socket) => {

    console.log("User Connected :", socket.id);

    socket.on("joinRoom", (userId) => {

        socket.join(userId);

        console.log("Joined Room :", userId);

    });

    socket.on("disconnect", () => {

        console.log("User Disconnected");

    });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {

    console.log(`Server Running : http://localhost:${PORT}`);

});