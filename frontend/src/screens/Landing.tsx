import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="pt-20">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex justify-center">
            <img
              src={"/chess.jpeg"}
              alt="chess board"
              className="w-4/5 rounded-xl"
            />
          </div>
          <div className=" text-center w-[450px] mx-auto">
            <h1 className="text-4xl font-bold text-white">
              Play Chess Online on #1 Site!
            </h1>
            <div className="flex justify-around mt-7">
              <h3 className="font-bold text-white">
                14,148{" "}
                <span className="text-slate-300 font-normal">Games Today</span>
              </h3>
              <h3 className="font-bold text-white">
                14,148{" "}
                <span className="text-slate-300 font-normal">Playing Now</span>
              </h3>
            </div>
            <div className="mt-4 flex flex-col gap-8">
              <button
                className="bg-[#81B64C]  text-white font-bold py-2 px-4 rounded-2xl flex cursor-pointer"
                onClick={() => navigate("/game")}
              >
                <div className="flex justify-center items-center mt-4 mx-4">
                  <img
                    src="https://www.chess.com/bundles/web/images/color-icons/playwhite.cea685ba.svg"
                    className="h-14 "
                  />
                </div>
                <div className=" flex flex-col text-left p-4">
                  <span className="text-2xl">Play Online</span>
                  <span className="text-sm font-normal mt-2">
                    Play with someone at your level
                  </span>
                </div>
              </button>
              <button className="bg-[#494844] hover:bg-#494844  text-white font-bold py-2 px-4 rounded-2xl flex cursor-pointer">
                <div className="flex justify-center items-center mt-4 mx-4">
                  <img
                    src="https://www.chess.com/bundles/web/images/color-icons/computer.f36f0d84.svg"
                    className="h-14 "
                  />
                </div>
                <div className=" flex flex-col text-left p-4">
                  <span className="text-2xl">Play Computer</span>
                  <span className="text-sm font-normal mt-2">
                    Play with someone at your level
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
