

const Navbar = () => {
  return (
    <nav className="w-full bg-gradient-to-r from-gray-900 via-blue-950 to-gray-900 text-white shadow-lg sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

       <a href="/"> <h1 className="text-xl font-bold tracking-wide text-blue-400 hover:text-purple-400 transition duration-300 cursor-pointer">
          Agency
        </h1>
        </a>
         
        <ul className="flex gap-8 font-medium">
          
          <li className="relative group cursor-pointer">
            <a href="/" className="hover:text-blue-400 transition duration-300">Home</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>
          

          <li className="relative group cursor-pointer">
            <a href="#about"  className="hover:text-blue-400 transition duration-300">About</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>

          <li className="relative group cursor-pointer">
            <a href="#services" className="hover:text-blue-400 transition duration-300">Service</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>

          <li className="relative group cursor-pointer">
            <a href="#contact" className="hover:text-blue-400 transition duration-300">Contact</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>

        </ul>

      </div>
    </nav>
  )}
export default Navbar;