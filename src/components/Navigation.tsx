import { useState } from "react";

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex justify-between items-center p-5 bg-gray-100 min-w-3x1 overflow-x-auto sticky top-0 z-50">
      <h1 className=" font-semibold text-2xl">Area</h1>
      <nav className="hidden sm:flex gap-6">
        <ul className="text-[clamp(1rem,1vw,1rem)] flex gap-27 md:gap-10 sm:gap-5 list-none m-0 p-0 font-sans">
          <li>
            <a className="text-gray-700 hover:text-[#485C11]" href="#">
              Benefits
            </a>
          </li>
          <li>
            <a className="text-gray-700 hover:text-[#485C11]" href="#">
              Specifications
            </a>
          </li>
          <li>
            <a className="text-gray-700 hover:text-[#485C11]" href="#">
              How-to
            </a>
          </li>
          <li>
            <a className="text-gray-700 hover:text-[#485C11]" href="#">
              Contact Us
            </a>
          </li>
        </ul>
      </nav>
      <div className="flex items-center">
        <button className="hidden sm:flex"><a href=""><img src="src/assets/profile.png" alt="profile" className="w-10"/></a></button>
        <span className="ml-5">
          <button className="bg-[#485C11] text-white rounded-3xl px-4 py-2 transition-all duration-300 ease-in-out hover:rounded hover:bg-[#485C11]">
            Learn More
          </button>
          <span className="ml-5">
            <button
              onClick={() => setOpen(true)}
              className="sm:hidden font-semibold text-3xl"
            >
              ☰
            </button>
          </span>
        </span>
      </div>

      {/* dimmed overlay when menu clicked  */}
      {open && (
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/50 z-40"
          />
        )}

      <div
        className={`fixed top-0 right-0 h-screen w-64 bg-gray-100 z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="h-screen">
          <ul className="text-[clamp(1.5rem,1vw,1rem)] flex flex-col justify-evenly h-full items-center font-bold">

            <span className="w-20">
              <button><a href=""><img src="src/assets/user.png" alt="profile"/></a></button>
              <p className="relative right-4">Username</p>
            </span>
            <li>
              <a className="text-gray-700 hover:text-[#485C11]" href="#">
                Benefits
              </a>
            </li>
            <li>
              <a className="text-gray-700 hover:text-[#485C11]" href="#">
                Specifications
              </a>
            </li>
            <li>
              <a className="text-gray-700 hover:text-[#485C11]" href="#">
                How-to
              </a>
            </li>
            <li>
              <a className="text-gray-700 hover:text-[#485C11]" href="#">
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {open && <></>}
    </header>
  );
}
