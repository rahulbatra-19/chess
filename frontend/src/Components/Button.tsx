import React from "react";

const Button = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) => {
  return (
    <button
      className="bg-[#81B64C] w-4/5 justify-center text-white font-bold py-2 px-4 rounded-2xl flex cursor-pointer"
      onClick={onClick}
    >
      <div className="flex justify-center items-center mt-4 mx-4">
        <img
          src="https://www.chess.com/bundles/web/images/color-icons/playwhite.cea685ba.svg"
          className="h-14 "
        />
      </div>
      <div className=" flex flex-col text-left p-4">
        <span className="text-2xl">{children}</span>
      </div>
    </button>
  );
};

export default Button;
