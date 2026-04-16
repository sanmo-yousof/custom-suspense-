import React from "react";
import Button from "./Button";

const images = [
  "/asset/icon1.png",
  "/asset/icon2.png",
  "/asset/icon3.png",
  "/asset/icon4.png",
  "/asset/icon5.png",
  "/asset/icon6.png",
  "/asset/icon7.png",
  "/asset/icon8.png",
  "/asset/icon9.png",
];

const Card = ({ card, id }) => {

  return (
    <div className="border shadow flex flex-col justify-between border-gray-100 bg-gray-50 rounded-md p-4">
      <div className="text-gray-600 flex items-center justify-between">
        <p className="text-base font-normal">{card}</p>
        <Button />
      </div>
      <div className="flex-1 flex justify-between items-center ">
        <div className="w-[120px] mx-auto my-4  h-[120px]">
          <img className="w-full  h-full" src={images[id]} alt={`icon-${id}`} />
        </div>
      </div>
    </div>
  );
};

export default Card;
