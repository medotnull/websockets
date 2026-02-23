"use strict";
// using Pure WEBSOCKET
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocket.Server({ port: 8000 });
//event handler
// whe3never there is a connection, call this function
wss.on('connection', function (socket) {
    console.log("user connected");
    // when we receive a message from client
    socket.on('message', (e) => {
        if (e.toString() === "ping") {
            socket.send("pong");
        }
    });
});
