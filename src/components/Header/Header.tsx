import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="flex items-center justify-between px-6 py-4 bg-transparent text-charcol">
        <div
          className="text-xl w-[70px] xl:w-[124px] font-bold self-start transition-opacity duration-300 xl:pl-4"
          style={{ opacity: isScrolled ? 1 : 0 }}
        >
          <a className="flex items-center" href="/">
            <img
              alt="Logo"
              fetchPriority="high"
              width="124"
              height="48"
              decoding="async"
              style={{ color: 'transparent' }}
              src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Logo.svg"
            />
          </a>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden xl:flex gap-6 items-center">
          <ul
            className={`flex gap-6 items-center transition-all duration-300 ${
              isMenuOpen 
                ? 'opacity-100 translate-x-0 pointer-events-auto' 
                : 'opacity-0 translate-x-10 pointer-events-none'
            }`}
          >
            <li>
              <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/services">
                Services
              </a>
            </li>
            <li>
              <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/their-stories">
                Their Stories
              </a>
            </li>
            <li>
              <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/our-story">
                Our Story
              </a>
            </li>
            <li>
              <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/blog">
                Varnan
              </a>
            </li>
            <li>
              <button className="bg-[#F15D2B] text-fs-18 text-white px-4 py-3 rounded-full flex items-center gap-2 hover:bg-orange-600 transition">
                Let's Talk
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-mail w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                </svg>
              </button>
            </li>
          </ul>
          <button 
            className="relative w-[50px] h-[50px] flex items-center justify-center"
            onClick={toggleMenu}
          >
            <img
              alt="bar 1"
              fetchPriority="high"
              width="50"
              height="50"
              decoding="async"
              className={`absolute transition-all duration-300 origin-center ${isMenuOpen ? 'rotate-45' : '-translate-y-2 rotate-0'}`}
              style={{ color: 'transparent' }}
              src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/MenuBrush.svg"
            />
            <img
              alt="bar 2"
              fetchPriority="high"
              width="50"
              height="50"
              decoding="async"
              className={`absolute transition-all duration-300 origin-center ${isMenuOpen ? '-rotate-45' : 'translate-y-2 rotate-0'}`}
              style={{ color: 'transparent' }}
              src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/MenuBrush.svg"
            />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="xl:hidden z-[60]">
          <button 
            className="relative w-[32px] h-[32px] pl-5 flex items-center justify-center"
            onClick={toggleMenu}
          >
            <img
              alt="bar 1"
              loading="lazy"
              width="32"
              height="32"
              decoding="async"
              className={`absolute transition-all duration-300 origin-center ${isMenuOpen ? 'rotate-45' : '-translate-y-1 rotate-0'}`}
              style={{ color: 'transparent' }}
              src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/MenuBrush.svg"
            />
            <img
              alt="bar 2"
              loading="lazy"
              width="32"
              height="32"
              decoding="async"
              className={`absolute transition-all duration-300 origin-center ${isMenuOpen ? '-rotate-45' : 'translate-y-2 rotate-0'}`}
              style={{ color: 'transparent' }}
              src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/MenuBrush.svg"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`xl:hidden fixed inset-0 z-40 transition-all duration-700 ${
          isMenuOpen ? 'opacity-50 bg-black' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleMenu}
      ></div>

      {/* Mobile Menu Content */}
      <div
        className={`xl:hidden fixed text-fs-16 top-[70px] backdrop-blur-sm right-0 w-44 z-50 transition-all duration-700 ${
          isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
        }`}
      >
        <ul className="flex flex-col gap-4 p-4">
          <li>
            <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/services">
              Services
            </a>
          </li>
          <li>
            <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/their-stories">
              Their Stories
            </a>
          </li>
          <li>
            <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/our-story">
              Our Story
            </a>
          </li>
          <li>
            <a className="hover:underline text-fs-16 2xl:text-fs-18 transition" href="/blog">
              Varnan
            </a>
          </li>
          <li>
            <button className="bg-[#F15D2B] text-white text-fs-18 w-full py-3 rounded-full flex items-center justify-center gap-2 hover:bg-orange-600 transition">
              Let's Talk
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-mail w-5 h-5"
                aria-hidden="true"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;

