import LogoAprende from "../assets/LogoAprende.png";
import Logo_Capacitate from "../assets/Logo_Capacitate_White.png";

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full bg-white shadow-sm z-10 mb-3 max-h-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between py-1.5">
        <div className="flex items-center gap-2 md:gap-4">
          <img
            src={LogoAprende}
            alt="Aprende"
            className="h-8 md:h-10 object-contain"
          />
          <img
            src={Logo_Capacitate}
            alt="Capacítate para el empleo"
            className="h-8 md:h-10 object-contain"
          />
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <div>
            <span className="text-gray-500 font-sans md:block">Mis Avances</span>
          </div>
          <div>
            <span className="text-gray-500  md:block">Ayuda</span>
          </div>
          <div className="relative cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </div>

          <div className="flex items-center gap-1 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-[#1a7a7a] flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          <div className="cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
