import React from "react";

const CardPlaceholder = () => {
  return (
    <div
      className="border shadow flex flex-col justify-between border-gray-100 bg-gray-50 rounded-md p-4"
    >
      <div className="text-gray-600 flex items-center justify-between">
        <p className="w-14 h-4 bg-gray-300"></p>
        <span className="h-4 w-4 rounded bg-gray-300"></span>
      </div>
      <div className="flex-1 flex justify-between items-center ">
        <div className="w-[120px] mx-auto my-4  h-[120px]">
          <div className="w-full bg-gray-300 h-full" />
        </div>
      </div>
    </div>
  );
};

export default CardPlaceholder;
