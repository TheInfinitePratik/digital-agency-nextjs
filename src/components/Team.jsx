const Team = () => {
  return (
    <section className="py-24 px-6 text-center bg-gradient-to-b from-[#020617] to-[#0a1124] text-white">

      <h2 className="text-4xl md:text-5xl font-bold mb-14">
        Our <span className="text-blue-400">Team</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        <div className="p-8 rounded-2xl border border-blue-900/40 bg-[#0b1733]/40 backdrop-blur-sm
        transition duration-300 hover:-translate-y-3 hover:border-blue-400
        hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]">

          <h3 className="text-xl font-semibold text-blue-300 mb-2">
            Pratik Mishra
          </h3>
          <p className="text-gray-400">Frontend Developer</p>
        </div>

        <div className="p-8 rounded-2xl border border-blue-900/40 bg-[#0b1733]/40 backdrop-blur-sm
        transition duration-300 hover:-translate-y-3 hover:border-blue-400
        hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]">

          <h3 className="text-xl font-semibold text-blue-300 mb-2">
            Pratiksha Mishra
          </h3>
          <p className="text-gray-400">Graphic Designer</p>
        </div>

       
        <div className="p-8 rounded-2xl border border-blue-900/40 bg-[#0b1733]/40 backdrop-blur-sm
        transition duration-300 hover:-translate-y-3 hover:border-blue-400
        hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]">

          <h3 className="text-xl font-semibold text-blue-300 mb-2">
            Saurav Mishra
          </h3>
          <p className="text-gray-400">Data Analyst</p>
        </div>

      </div>

    </section>
  );
};

export default Team;