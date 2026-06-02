const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let users = 0;

const activeUsers = new Set();

io.on("connection", (socket) => {

    console.log("User Connected");

    users++;
    io.emit("user count", users);

    socket.on("join-room", (data) => {

        if (activeUsers.has(data.username)) {

            socket.emit("username taken");

            return;
        }

        activeUsers.add(data.username);

        socket.username = data.username;
        socket.room = data.room;

        socket.join(data.room);

        socket.emit("join success");

        socket.to(data.room).emit("chat message", {
            username: "System",
            message: `${data.username} joined ${data.room}`,
            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })
        });

    });

    socket.on("chat message", (data) => {

        data.time = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        io.to(data.room).emit(
            "chat message",
            data
        );

    });

    socket.on("typing", (data) => {

        socket.to(data.room).emit(
            "typing",
            data
        );

    });

    socket.on("disconnect", () => {

        console.log("User Disconnected");

        users--;

        io.emit("user count", users);

        if (socket.username) {
            activeUsers.delete(socket.username);
        }

        if (socket.username && socket.room) {

            socket.to(socket.room).emit(
                "chat message",
                {
                    username: "System",
                    message: `${socket.username} left the room`,
                    time: new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit"
                    })
                }
            );

        }

    });

});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});