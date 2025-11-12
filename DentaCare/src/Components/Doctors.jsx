import React from 'react'

const Doctors = () => {
  return (
    <>
      <section className="py-20 bg-gradient-to-b from bg-gray-50 to-white">
        <div className="w-[1000px] mx-auto p-6">
          <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12 tracking-tight">
            Meet Our Expert Team
          </h2>
          <div className="flex gap-6">
            <div className="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img
                src="/src/assets/images/image3.jpg"
                alt="Doctor 1"
                className="w-full h-50 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Richard Morgan
                </h3>
                <p className="text-gray-600">Dentist</p>
              </div>
            </div>

            <div className="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img
                src="/src/assets/images/image4.jpg"
                alt="Doctor 2"
                className="w-full h-50 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Collins Patterson
                </h3>
                <p className="text-gray-600">Dentist</p>
              </div>
            </div>

            <div className="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img
                src="/src/assets/images/image5.jpg"
                alt="Doctor 3"
                className="w-full h-50 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  James Rodriguez
                </h3>
                <p className="text-gray-600">Dentist</p>
              </div>
            </div>

            <div className="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img
                src="/src/assets/images/image7.jpg"
                alt="Doctor 4"
                className="w-full h-50 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Fred Moore</h3>
                <p className="text-gray-600">Dentist</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Doctors