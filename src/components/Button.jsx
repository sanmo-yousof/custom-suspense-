"use client";

import { Heart } from "lucide-react";
import React, { useState } from "react";

const Button = () => {
  const [fvrt, setFvrt] = useState(false);
  return (
    <button
      className="cursor-pointer p-2 duration-300 rounded-md hover:bg-gray-200  hover:text-gray-900"
      onClick={() => setFvrt(!fvrt)}
    >
      <Heart size={16} fill={fvrt ? "red" : "background"} />
    </button>
  );
};

export default Button;
