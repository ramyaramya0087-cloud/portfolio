import profile from "../assets/images/profile.png";
function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#050816] text-white flex items-center px-10"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-green-400 text-xl mb-3">
            Hello, I'm
          </p>

          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">
            S.Ramya
          </h1>

          <h2 className="text-3xl text-gray-300 mt-4">
            Full Stack Developer
          </h2>

          <p className="mt-6 text-gray-400 text-lg leading-8">
            Passionate about Full Stack Development, Machine Learning,
            and building real-world web applications.
          </p>

          <div className="mt-8 flex gap-5">
            {/* <button className="bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-full font-bold transition">
              Hire Me
            </button> */}

            <a
               href="/resume.pdf"
               download
               className="px-8 py-4 bg-green-500 text-black font-semibold rounded-xl hover:bg-green-400 transition"
             >
            Download Resume
           </a>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">
          {/* <div className="w-80 h-80 rounded-full border-4 border-green-400 overflow-hidden shadow-[0_0_40px_rgba(34,197,94,0.6)]"> */}
          <div className="relative w-72 h-72 md:w-96 md:h-96">

  {/* Glow */}
  <div className="absolute inset-0 rounded-full bg-green-500 blur-3xl opacity-30 animate-pulse"></div>

  {/* Border */}
  <div className="absolute inset-0 rounded-full border-4 border-green-400"></div>

  {/* Image */}
  <img
    src={profile}
    alt="Profile"
    className="relative w-full h-full rounded-full object-cover border-4 border-green-500 shadow-2xl"
  />

</div>
          
        </div>

      </div>
    </section>
  );
}

export default Home;