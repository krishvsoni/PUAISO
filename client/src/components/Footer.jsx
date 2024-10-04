const Footer = () => {
  return (
    <footer className=" text-white">
      {/* Top Section */}
      <div className="container mx-auto p-3 rounded-[40px] md:p-10 lg:p-10 bg-[#000000] opacity-[82%]">
        <div className="flex flex-col md:flex-row justify-between">
          {/* Left Side */}
          <div className="flex flex-col space-y-7 md:w-1/2 lg:pl-0 pl-10">
            <h1 className="font-extrabold text-[21px] tracking-[2%] roboto-flex">
              PUAISO
            </h1>
            <div className="flex space-x-[60px]">
              <nav className="space-y-7 text-[#959595] font-extralight roboto-flex tracking-[2%]">
                <a href="/" className="block relative transition-transform duration-300 ease-in-out hover:scale-110 hover:underline">
                  Home
                </a>
                <a href="/dashboard" className="block relative transition-transform duration-300 ease-in-out hover:scale-110 hover:underline">
                  Dashboard
                </a>
                <a href="/events#event" className="block relative transition-transform duration-300 ease-in-out hover:scale-110 hover:underline">
                  Events
                </a>
              </nav>
              <nav className="space-y-7 text-[#959595] font-extralight roboto-flex tracking-[2%]">
                <a href="events#workshop" className="block relative transition-transform duration-300 ease-in-out hover:scale-110 hover:underline">
                Workshops
                </a>
                <a href="events#seminar" className="block relative transition-transform duration-300 ease-in-out hover:scale-110 hover:underline">
                Seminars
                </a>
                <a href="/history" className="block relative transition-transform duration-300 ease-in-out hover:scale-110 hover:underline">
                  History
                </a>
              </nav>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center pt-4 md:mt-[40px] md:w-1/2">
            <h1 className="font-extrabold text-[21px] tracking-[2%] roboto-flex">
              Social Media
            </h1>
            <div className="flex space-x-4 mt-4 ">
              <a href="#" className="bg-gray-700 rounded-full relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
                <img
                  src="/facebook.png"
                  alt="Facebook"
                  className="h-[50px] w-[50px] p-2"
                />
              </a>
              <a href="https://x.com/puaiso?s=11" className="bg-gray-700 rounded-full relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" target="_blank">
                <img src="/twitter.png" alt="X" className="h-[50px] w-[50px] p-3" />
              </a>
              <a href="#" className="bg-gray-700 rounded-full relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
                <img
                  src="/linkedin.png"
                  alt="LinkedIn"
                  className="h-[50px] w-[50px] p-3"
                />
              </a>
              <a href="https://www.instagram.com/thepu.aisociety?igsh=djR6OWNueXh5MHM3" className="bg-gray-700 rounded-full relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" target="_blank">
                <img
                  src="/insta.png"
                  alt="Instagram"
                  className="h-[50px] w-[50px] p-2"
                />
              </a>
              <a href="https://discord.gg/75v3eC8EmK" className="bg-gray-700 rounded-full relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" target="_blank">
                <img
                  src="/discord.png"
                  alt="Discord"
                  className="h-[50px] w-[50px] p-2"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* PUAISO Text */}
      <div className="flex justify-center pl-4 py-1 lg:pl-12 lg:py-1">
        <div
          className="h-auto w-full max-w-[1350px] flex items-center justify-center masked-text"
          style={{
            backgroundImage: "url('/maskingimage.png')", // Replace with the actual path to maskingimage.png
          }}
        >
          <span
            className="text-[65px] md:text-[150px] lg:text-[245px] font-bold"
            style={{ letterSpacing: "0.2em" }} // Adjust this value for more or less spacing
          >
            PUAISO
          </span>
        </div>
      </div>

      <style>{`
        .masked-text {
          background-size: cover;
          background-repeat: no-repeat;
          background-position: center;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* Bottom Links */}
      <div className="flex justify-center items-center border-t border-gray-700 bg-[#2F2F2F] text-white lg:p-4 lg:rounded-[20px] rounded-[10px] px-2 py-1 text-[14px] md:text-[16px] lg:px-10 lg:text-[19px]">
        <p className="relative inline-block transition-transform duration-300 font-bold  ease-in-out hover:scale-110">© PUAISO 2024</p>
        {/* <div className="flex space-x-4">
          <a href="#" className="hover:underline relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Term Of Use
          </a>
          <a href="#" className="hover:underline relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Privacy Policy
          </a>
          <a href="#" className="hover:underline relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Licensing
          </a>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;