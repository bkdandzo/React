import React from 'react'

const Blog = () => {
  return (
    <>
      <section class="mt-4">
        <div class="w-[1000px] mx-auto px-6">
          <h2 class="text-4xl font-bold text-gray-800 text-center mb-4 tracking-tight">
            Latest Blog Posts
          </h2>
          <p class="text-center text-gray-600 mb-15 w-[700px] mx-auto">
            Stay updated with our latest dental care tips and news.
          </p>

          <div class="flex gap-6">
            <div class="w-[333px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img
                src="/src/assets/images/image8.jpg"
                alt="Dental 1"
                class="w-full h-50 object-cover"
              />
              <div class="p-4">
                <h3 class="text-xl font-semibold text-gray-800 mb-2">
                  Top 5 Tips for a Brighter Smile
                </h3>
                <p class="text-gray-600 mb-4">
                  Learn how to maintain a healthy and bright smile with these
                  tips.
                </p>

                <a
                  href="#"
                  class="text-indigo-600 hover:text-indigo-800 transition-all"
                >
                  Read More
                </a>
              </div>
            </div>

            <div class="w-[333px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img
                src="/src/assets/images/image9.jpg"
                alt="Dental 2"
                class="w-full h-50 object-cover"
              />
              <div class="p-4">
                <h3 class="text-xl font-bold text-gray-800 mb-2">
                  Understanding Dental Implants
                </h3>
                <p class="text-gray-600 mb-4">
                  Everything you need to know about dental implants.
                </p>

                <a
                  href="#"
                  class="text-indigo-600 hover:text-indigo-800 transition-all"
                >
                  Read More
                </a>
              </div>
            </div>

            <div class="w-[333px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img
                src="/src/assets/images/image10.jpg"
                alt="Dental 3"
                class="w-full h-50 object-cover"
              />
              <div class="p-4">
                <h3 class="text-xl font-bold text-gray-800 mb-2">
                  Benefits of Regular Checkups
                </h3>
                <p class="text-gray-600 mb-4">
                  Discover why regular dentist visits are crucial for oral
                  health.
                </p>

                <a
                  href="#"
                  class="text-indigo-600 hover:text-indigo-800 transition-all"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Blog