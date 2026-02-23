const Services = () => {
  return (
    <section id="services" className="py-24 px-6 text-center bg-gradient-to-b from-[#0a1124] to-[#020617] text-white">

      <h2 className="text-4xl md:text-5xl font-bold mb-14">
         Our <span className="text-blue-400">Services</span>
        </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        <div className="p-8 rounded-xl border border-blue-900/40 bg-[#0b1733]/40 
        transition duration-300 hover:-translate-y-3 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]">
          <h3 className="text-xl font-semibold mb-3 text-blue-300">Web Design</h3>
          <p className="text-gray-400">
            Modern and clean website design for businesses.
          </p>
        </div>

        <div className="p-8 rounded-xl border border-blue-900/40 bg-[#0b1733]/40 
        transition duration-300 hover:-translate-y-3 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]">
          <h3 className="text-xl font-semibold mb-3 text-blue-300">Development</h3>
          <p className="text-gray-400">
            Fast and responsive websites using Next.js.
          </p>
        </div>

        <div className="p-8 rounded-xl border border-blue-900/40 bg-[#0b1733]/40 
        transition duration-300 hover:-translate-y-3 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]">
          <h3 className="text-xl font-semibold mb-3 text-blue-300">SEO Optimization</h3>
          <p className="text-gray-400">
            Improve your ranking and online visibility.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Services;  