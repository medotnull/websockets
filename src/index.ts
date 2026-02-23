
// using Pure WEBSOCKET

import {WebSocket} from "ws";

const wss = new WebSocket.Server({ port: 8000 });

//event handler
// whe3never there is a connection, call this function
wss.on('connection', function(socket) {
    console.log("user connected")

    // when we receive a message from client
    socket.on('message', (e) => {
        if (e.toString() === "ping") {
            socket.send("pong");
        }
    })
})