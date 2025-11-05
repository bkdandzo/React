import React from "react";
import Trumpet from "./assets/Trumpet.png";
import Trombone from "./assets/trombone.png";
import Cornet from "./assets/cornet.png";
import AltoSax from "./assets/altosax.png";

const Card = () => {
  return (
    <>
      <h1 class="text-5xl font-extrabold text-center uppercase p-5">
        Dan - Kay's Instrument Hub
      </h1>

      <p class="bg-sky-500/75 pb-5 text-2xl text-center shadow-2xl">
        Welcome to Dan-Kay's Instrument Hub, where you can find the perfect
        instrument to bring your music to life .
      </p>

      <div class="grid grid-cols-4 bg-white gap-4 ml-7 mr-7 mt-5 p-5">
        <div>
          <div class="relative">
            <button class="bg-black text-white absolute ml-[9rem] h-[2rem] px-1 text-xs right-0">
              Pro Instrument
            </button>
            <img src={Trumpet} alt="Student Instrument" />
          </div>
          <p class="text-black text-center mb-3">Trumpet</p>
          <p class="text-center text-black">
            $<strong class="text-2xl">1950</strong>.90
          </p>
          <p class="opacity-30 text-center text-black mb-5">
            Or 9x <span class="text-xl">$</span>950.21
          </p>
          <button class="bg-black text-white w-full py-3">Add To Cart</button>
        </div>

        <div>
          <div class="relative">
            <button class="bg-black text-white absolute ml-[9rem] h-[2rem] px-1 text-xs right-0">
              Student Instrument
            </button>
            <img src={Trombone} alt="Pro Instrument" />
          </div>
          <p class="text-black text-center mb-3">Trombone</p>
          <p class="text-center text-black">
            $<strong class="text-2xl">800</strong>
            <div className="50"></div>
          </p>
          <p class="opacity-30 text-center text-black mb-5">
            Or 9x <span class="text-xl">$</span>400.21
          </p>
          <button class="bg-black text-white w-full py-3">Add To Cart</button>
        </div>

        <div>
          <div class="relative">
            <button class="bg-black text-white absolute ml-[9rem] h-[2rem] px-1 text-xs right-0">
              Pro Instument
            </button>
            <img src={Cornet} alt="Student Instrument" />
          </div>
          <p class="text-black text-center mb-10.5">Cornet</p>
          <p class="text-center text-black">
            $<strong class="text-2xl">2300</strong>.90
          </p>
          <p class="opacity-30 text-center text-black mb-5">
            Or 9x <span class="text-xl">$</span>1150.21
          </p>
          <button class="bg-black text-white w-full py-3">Add To Cart</button>
        </div>

        <div>
          <div class="relative">
            <button class="bg-black text-white absolute ml-[9rem] h-[2rem] px-1 text-xs right-0">
              Student Instruent
            </button>
            <img src={AltoSax} alt="Pro Instrument" />
          </div>
          <p class="text-black text-center mb-3">Alto Saxophone</p>
          <p class="text-center text-black">
            $<strong class="text-2xl">900</strong>.90
          </p>
          <p class="opacity-30 text-center text-black mb-5">
            Or 9x <span class="text-xl">$</span>500.21
          </p>
          <button class="bg-black text-white w-full py-3">Add To Cart</button>
        </div>
      </div>
    </>
  );
};

export default Card;
