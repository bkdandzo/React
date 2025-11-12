import React from "react";

const Contact = () => {
  return (
    <>
      <section className="py-20">
        <div className="w-[1000px] mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4 pt-12 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-center text-gray-600 mb-12 w-[700px] mx-auto">
            A small river namd Duden flows by, creating a serence setting for
            your inquiries.
          </p>

          <div className="flex gap-6">
            <div className="w-[500px]">
              <div className="rounded-2xl shadow-xl border-t-4 border-indigo-600 hover:shadow-2xl transition-all duration-300 p-20">
                <form>
                  <select className="w-full p-3 mb-5 rounded-lg border-gray-50 border border-gray-300 text-gray-800 focus:outline-none focus:focus-ring-2 focus:ring-indigo-500 transition">
                    <option>Select</option>
                    <option>Appointment</option>
                    <option>Billing</option>
                    <option>General</option>

                    <input
                      type="text"
                      placeholder="Name"
                      className="w-full p-3 mb-4 rounded-lg border-gray-50 border border-gray-300 text-gray-800 focus:outline-none focus-ring-2 focus:ring-indigo-500 transition"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full p-3 mb-4 rounded-lg border-gray-50 border border-gray-300 text-gray-800 focus:outline-none focus-ring-2 focus:ring-indigo-500 transition"
                    />
                    <textarea
                      placeholder="Message"
                      className="w-full p-3 mb-4 rounded-lg border-gray-50 border border-gray-300 text-gray-800 focus:outline-none focus-ring-2 focus:ring-indigo-500 transition"
                    ></textarea>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-3 rounded-lg shadow-md"
                    >
                      Send Message
                    </button>
                  </select>
                </form>
              </div>
            </div>

            <div className="w-[500px]">
              <div className="bg-blue-900 text-white p-8 rounded shadow-2xl border-t-4 border-indigo-600 hover:shadow-2xl transition-all duration-300 p-7">
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <p className="mb-4 flex items-center">
                  <i className="fas fa-map-marker-alt mr-3 text-indigo-300"></i>
                  123 Duben Road, Dental City, DC 12345
                </p>

                <p className="mb-4 flex items-center">
                  <i className="fas fa-phone mr-3 text-indigo-300"></i>
                  <a
                    href="tel: +1 (234) 7890"
                    className="hover:text-indigo-300 transition"
                  >
                    {" "}
                    +1 (234) 7890{" "}
                  </a>
                </p>

                <p className="mb-4 flex items-center">
                  <i className="fas fa-envelope mr-3 text-indigo-300"></i>
                  <a
                    href="mailto: info@dentacare.com"
                    className="hover:text-indigo-300 transition"
                  >
                    {" "}
                    info@dentacare.com{" "}
                  </a>
                </p>

                <p className="mb-4 flex items-center">
                  <i className="fas fa-clock mr-3 text-indigo-300"></i>
                  Mon-Fri 8 AM - 5 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
