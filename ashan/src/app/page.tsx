// src/app/page.tsx

"use client";

import React from "react";

const Home = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 px-6 py-12">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-blue-800 mb-6">
        World of Ships
      </h1>

      {/* Description */}
      <p className="text-gray-700 text-center max-w-2xl mb-10">
        Ships duniya ki sab se badi transport aur trade ke liye use hone wali 
        machines hain. Ye oceans aur seas par travel karti hain aur cargo, 
        passengers, aur military purposes ke liye istemal hoti hain.
      </p>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Card 1 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Cargo Ships
          </h2>
          <p className="text-gray-600 text-sm">
            Ye ships bade containers aur goods ek mulk se doosre mulk tak 
            transport karte hain.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Passenger Ships
          </h2>
          <p className="text-gray-600 text-sm">
            In ships ka use logon ko long distance safar karwane ke liye hota hai, 
            jaise cruise ships jo luxury aur comfort provide karti hain.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Naval Ships
          </h2>
          <p className="text-gray-600 text-sm">
            Ye military purposes ke liye banaye jate hain jo defense aur security 
            provide karte hain oceans par.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Home;