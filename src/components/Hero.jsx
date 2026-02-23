const Hero = () => {
  return (
    <section className="w-full min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-gray-950 via-blue-950 to-gray-950 text-white">

      <div className="max-w-6xl mx-auto text-center px-6">

        
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          We Build Modern <span className="text-blue-400">Digital Experiences</span>
        </h1>

        
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Simple Digital Agency landing page built using Next.js and Tailwind CSS.
          Clean UI, modern design and smooth user experience.
        </p>

        
        <div className="mt-10 flex justify-center gap-6">

          <a href="#contact"><button className="
            px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 transition duration-300 shadow-lg hover:scale-105">Get Started
          </button>
          </a>

          <button className="
            px-6 py-3 rounded-lg border border-blue-400 hover:bg-blue-400 hover:text-black transition duration-300">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
};

export default Hero;