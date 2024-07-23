"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameManager = void 0;
const message_1 = require("./message");
const Game_1 = require("./Game");
class GameManager {
    constructor() {
        this.games = [];
        this.pendingUser = null;
        this.users = [];
    }
    addUser(socket) {
        this.users.push(socket);
        this.addHandler(socket);
    }
    removeUser(socket) {
        this.users = this.users.filter((userws) => userws !== socket);
        // stop the game here because the user left the game
    }
    addHandler(socket) {
        socket.on("message", (message) => {
            const data = JSON.parse(message.toString());
            console.log("data", data);
            switch (data.type) {
                case message_1.INIT_GAME:
                    if (this.pendingUser) {
                        //   start a game
                        const game = new Game_1.Game(this.pendingUser, socket);
                        this.games.push(game);
                        this.pendingUser = null;
                    }
                    else {
                        this.pendingUser = socket;
                    }
                    break;
                // Add more handlers for other game events
                case message_1.MOVE:
                    console.log("inside move");
                    const game = this.games.find((game) => game.player1 === socket || game.player2 === socket);
                    if (game) {
                        console.log("inside make move");
                        game.makeMove(socket, data.payload.move);
                    }
                    break;
            }
        });
    }
}
exports.GameManager = GameManager;
