const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 text-center bg-gradient-to-b from-[#020617] to-[#0a1124] text-white">

      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Contact <span className="text-blue-400">Us</span>
      </h2>

      <p className="text-gray-400 mb-12">
        Have a project in mind? Let's build something amazing together.
      </p>

      <form className="max-w-xl mx-auto space-y-6">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded-xl bg-[#0b1733]/40 border border-blue-900/40
          focus:outline-none focus:border-blue-400 transition duration-300
          placeholder:text-gray-500"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 rounded-xl bg-[#0b1733]/40 border border-blue-900/40
          focus:outline-none focus:border-blue-400 transition duration-300
          placeholder:text-gray-500"
        />

        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full p-4 rounded-xl bg-[#0b1733]/40 border border-blue-900/40
          focus:outline-none focus:border-blue-400 transition duration-300
          placeholder:text-gray-500"
        ></textarea>

        <button className="px-8 py-3 rounded-xl bg-blue-500 hover:bg-blue-600
        transition duration-300 shadow-lg hover:scale-105">
          Send Message
        </button>

      </form>

    </section>
  );
};

export default Contact;