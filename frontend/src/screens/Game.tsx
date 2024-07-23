import React, { useEffect, useState } from "react";
import ChessBoard from "../Components/ChessBoard";
import Button from "../Components/Button";
import { useSocket } from "../hooks/useSockets";
import { Chess } from "chess.js";
export const INIT_GAME = "init_game";
export const MOVE = "move";
export const GAME_OVER = "game_over";

const Game = () => {
  const socket = useSocket();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [chess, setChess] = useState(new Chess());
  // const [ascii, setAscii] = useState(board);
  const [board, setBoard] = useState(chess.board());
  const [gameStarted, setGameStarted] = useState(false);
  const [color, setColor] = useState<"WHITE" | "BLACK">("WHITE");
  useEffect(() => {
    if (!socket) {
      return;
    }
    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log(message);
      switch (message.type) {
        case INIT_GAME: {
          setBoard(chess.board());
          setGameStarted(true);
          console.log(message?.payload?.color);
          setColor(message?.payload?.color?.toUpperCase());
          // setChess(chess);
          console.log("Game initialized");
          break;
        }
        case MOVE: {
          const move = message.payload;
          chess.move(move);
          setBoard(chess.board());
          console.log("Move made");
          break;
        }
        case GAME_OVER:
          console.log("Game Over");
          break;
        default:
      }
    };
  }, [socket]);
  if (!socket) return <div>Connecting...</div>;
  return (
    <div className="justify-center flex">
      <div className="pt-8 w-full">
        <div className="grid grid-cols-6 gap-4 ">
          <div className="xl:col-span-4 col-span-6 flex justify-center ">
            <ChessBoard
              setBoard={setBoard}
              board={board}
              socket={socket}
              chess={chess}
              type={color}
            />
          </div>
          <div className="xl:col-span-2 ">
            {!gameStarted && (
              <Button
                onClick={() => {
                  socket.send(
                    JSON.stringify({
                      type: INIT_GAME,
                    })
                  );
                }}
              >
                {" "}
                Play
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;
