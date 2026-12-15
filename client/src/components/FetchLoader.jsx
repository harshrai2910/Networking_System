import React from "react";

const FetchLoader = () => {
  return (
    <div className="flex justify-center items-center mt-10">
      <div className="inline-flex justify-center items-center space-x-2">
        <div className="h-2 w-2 animate-bounce rounded-full bg-blue-600 [animation-duration:0.6s] [animation-delay:-0.3s]"></div>
        <div className="h-2 w-2 animate-bounce rounded-full bg-blue-600 [animation-duration:0.6s] [animation-delay:-0.15s]"></div>
        <div className="h-2 w-2 animate-bounce rounded-full bg-blue-600 [animation-duration:0.6s]"></div>
      </div>
    </div>
  );
};

export default FetchLoader;
