import React from "react";

const Hero = () => {
  return (
    <>
      <section className="bg-[url('/src/assets/images/image1.jpg')] h-[50rem] pt-20 bg-cover bg-no-repeat relative pb-30">
        <div className="bg-gradient-to-b from-blue-900 to to-black/50 absolute inset-0">
          <div className="w-[1000px] mx-auto px-10 relative z-10">
            <div className="text-white w-[700px] mt-35">
              <h1 className="text-5xl font-extrabold leading-tight tracking-tight drop-shadow-md">
                Modern Dentistry in a Calm Environment
              </h1>
              <p className="text-lg text-gray-200">
                A small river named Duben flows by their place, providing a
                serene environment for your dental care.
              </p>

              <button className="mt-8 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-3 rounded-full shadow-lg">
                Book An Appointment
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
