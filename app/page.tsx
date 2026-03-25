"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const HomePage = () => {
  const [roomID, setRoomId] = useState("");
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <input
        type="text"
        placeholder="Enter your Room ID..."
        className="w-[40%] px-6 py-5 bg-gray-300 rounded-lg outline-none"
        onChange={(e) => setRoomId(e.target.value)}
      />
      <button
      onClick={() => {
        router.push(`/room/${roomID}`)
      }}
       className="mt-6 bg-blue-800 px-12 py-3 rounded-lg cursor-pointer hover:bg-blue-950 transition-all duration-200 text-white">
        Join Now
      </button>
    </div>
  );
};

export default HomePage;
