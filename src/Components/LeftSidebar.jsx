import React from "react";

const LeftSidebar = () => {
  return (
    <div className="box-border border border-gray-400 rounded-md p-4 h-[510px] w-[400px] flex-row">
      <div>
        <div className="flex justify-between">
          <h2 className="text-l font-semibold">Add to your feed</h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-info-icon lucide-info"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
        </div>

        <div className="mb-5 mt-5">
          <div className="flex gap-x-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/9f/MCF_Logo.jpg"
              alt="Mastercard"
              className="rounded-lg w-15 h-15"
            />
            <div>
              <h3 className="font-semibold text-lg">Mastercard Foundation</h3>
              <p>Company . Non Profit Organization Management</p>
            </div>
          </div>

          <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-600 rounded-full bg-transparent text-gray-500 text-sm font-semibold mx-auto mt-3 hover:bg-gray-100 hover:border-black hover:text-black transition-all">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-plus-icon lucide-plus"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            Follow
          </button>
        </div>

        <div className="mb-5 mt-5">
          <div className="flex gap-x-2">
            <img
              src="https://rafarjonilla.com/wp-content/uploads/w3schools.png"
              alt="Mastercard"
              className="rounded-lg w-15 h-15"
            />
            <div>
              <h3 className="font-semibold text-lg">W3 Schools</h3>
              <p>Education . E-Learning Providers</p>
            </div>
          </div>

          <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-600 rounded-full bg-transparent text-gray-500 text-sm font-semibold mx-auto mt-3 hover:bg-gray-100 hover:border-black hover:text-black transition-all">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-plus-icon lucide-plus"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            Follow
          </button>
        </div>

        <div className="mb-5 mt-5">
          <div className="flex gap-x-2">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl3kAU70uxo2bui77S3Kq8-zn7YKemj19_3g&s"
              alt="Bank Of Ghana"
              className="rounded-lg w-15 h-15"
            />
            <div>
              <h3 className="font-semibold text-lg">Bank of Ghana</h3>
              <p>Company . Government Administration</p>
            </div>
          </div>

          <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-600 rounded-full bg-transparent text-gray-500 text-sm font-semibold mx-auto mt-3 hover:bg-gray-100 hover:border-black hover:text-black transition-all">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-plus-icon lucide-plus"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            Follow
          </button>
        </div>

        <div className="px-4 py-3 border-t border-gray-100 w-100 h-20">
          <a
            href="#"
            className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors"
          >
            View all recommendations
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-right-icon lucide-arrow-right"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Linked Logo and Copyright*/}
      <div className="pl-7">
        <div className="flex flex-wrap gap-2 text-gray-600">
          <a href="">About</a>
          <a href="">Accessibility</a>
          <a href="">Help Center</a>
          <a href="">Privacy and Terms</a>
          <a href="">Ad Choices</a>
          <a href="">Advertising</a>
          <a href="">Business Services</a>
          <a href="">Get the Linkedin App</a>
          <a href="">More</a>
        </div>

        <div className="flex items-center gap-1.5 mt-3">
          <span class="text-xs font-semibold text-blue-600">Linked</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            className="flex-shrink-0"
          >
            <rect width="14" height="14" rx="2" fill="#0A66C2" />
            <text
              x="7"
              y="10.5"
              fontSize="9"
              fill="white"
              textAnchor="middle"
              fontWeight="bold"
            >
              in
            </text>
          </svg>
          <footer>
            <p className="text-sm text-gray-600">LinkedIn Corporation @ 2026</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
