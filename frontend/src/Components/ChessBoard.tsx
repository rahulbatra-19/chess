import { Chess, Color, PieceSymbol, Square } from "chess.js";
import React, { useState } from "react";
import { MOVE } from "../screens/Game";

const ChessBoard = ({
  board,
  socket,
  setBoard,
  chess,
  type,
}: {
  board: ({
    square: Square;
    type: PieceSymbol;
    color: Color;
  } | null)[][];
  socket: WebSocket; // Socket for communication with the server
  setBoard: React.Dispatch<
    React.SetStateAction<
      ({
        square: Square;
        type: PieceSymbol;
        color: Color;
      } | null)[][]
    >
  >;
  chess: Chess; // Chess.js instance for game logic
  type: "WHITE" | "BLACK";
}) => {
  const [from, setFrom] = useState<Square | null>(null);
  console.log("type: " + type);
  return (
    <div
      className={`text-white-200 rounded ${
        type === "BLACK" && "transform rotate-180"
      }`}
    >
      {board.map((row, i) => {
        return (
          <div key={i} className={`flex `}>
            {row.map((square, j) => {
              const sqaureRepresentation = (String.fromCharCode(97 + (j % 8)) +
                "" +
                (8 - i)) as Square;
              return (
                <button
                  onClick={() => {
                    console.log("hola");
                    console.log("sqaure", sqaureRepresentation);
                    if (!from) {
                      setFrom(sqaureRepresentation);
                    } else {
                      socket.send(
                        JSON.stringify({
                          type: MOVE,
                          payload: {
                            move: {
                              from: from,
                              to: sqaureRepresentation,
                            },
                          },
                        })
                      );
                      setFrom(null);
                      chess.move({
                        from: from,
                        to: sqaureRepresentation,
                      });
                      setBoard(chess.board());

                      console.log("heloo", from, sqaureRepresentation);
                    }
                  }}
                  key={j}
                  className={`w-24 h-24 ${
                    (i + j) % 2 === 0 ? "bg-[#EBECD0]" : "bg-[#739552]"
                  } cursor-pointer pointer-events-auto`}
                >
                  <div className="flex h-full w-full justify-center items-center">
                    {square && (
                      <img
                        className={`w-20 ${
                          type === "BLACK" && "transform rotate-180"
                        }`}
                        src={`${square?.color}${square?.type}.png`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export default ChessBoard;
