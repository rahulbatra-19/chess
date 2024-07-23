import { WebSocket } from "ws";
import { INIT_GAME, MOVE } from "./message";
import { Game } from "./Game";

export class GameManager {
  private games: Game[];
  private pendingUser: WebSocket | null;
  private users: WebSocket[];
  constructor() {
    this.games = [];
    this.pendingUser = null;
    this.users = [];
  }
  addUser(socket: WebSocket) {
    this.users.push(socket);
    this.addHandler(socket);
  }
  removeUser(socket: WebSocket) {
    this.users = this.users.filter((userws) => userws !== socket);
    // stop the game here because the user left the game
  }
  private addHandler(socket: WebSocket) {
    socket.on("message", (message) => {
      const data = JSON.parse(message.toString());
      console.log("data", data);
      switch (data.type) {
        case INIT_GAME:
          if (this.pendingUser) {
            //   start a game
            const game = new Game(this.pendingUser, socket);
            this.games.push(game);
            this.pendingUser = null;
          } else {
            this.pendingUser = socket;
          }
          break;
        // Add more handlers for other game events
        case MOVE:
          console.log("inside move");
          const game = this.games.find(
            (game) => game.player1 === socket || game.player2 === socket
          );
          if (game) {
            console.log("inside make move");
            game.makeMove(socket, data.payload.move);
          }
          break;
      }
    });
  }
}
