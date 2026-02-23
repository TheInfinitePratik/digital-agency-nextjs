const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black via-[#020617] to-[#0a1124] text-white py-16 text-center">

      <h2 className="text-2xl font-bold text-blue-400 mb-3">
        Agency
      </h2>

      <p className="text-gray-400 mb-6">
        Building modern digital experiences with Next.js and Tailwind CSS.
      </p>

      <div className="flex justify-center gap-8 text-sm mb-8">

        <span className="cursor-pointer hover:text-blue-400 transition duration-300">
          Home
        </span>

        <span className="cursor-pointer hover:text-blue-400 transition duration-300">
          About
        </span>

        <span className="cursor-pointer hover:text-blue-400 transition duration-300">
          Services
        </span>

        <span className="cursor-pointer hover:text-blue-400 transition duration-300">
          Contact
        </span>

      </div>

      <div className="w-24 h-[1px] bg-blue-500/40 mx-auto mb-6"></div>

      <p className="text-gray-500 text-xs">
        © 2026 Agency. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;