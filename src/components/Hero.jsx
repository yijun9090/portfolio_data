import June from "../assets/June.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen h-screen w-full bg-white flex items-center justify-center overflow-x-auto">

      <div className="h-[82vh] w-[78%] min-w-[900px] grid grid-cols-[0.7fr_1.2fr_0.75fr] overflow-hidden rounded-2xl shadow-sm mt-8">

        {/* LEFT — white, identity aligned right-middle */}
        <div className="bg-white flex flex-col justify-center items-end px-10 py-10 border-r border-slate-100">
          <div className="space-y-2 text-right">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-none">
              June
            </h1>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400 font-medium">
              Data Analyst
            </p>
          </div>
        </div>

        {/* MIDDLE — photo with breathing room */}
        <div className="bg-slate-100 flex items-center justify-center px-8 py-10">
          <img
            src={June}
            alt="June"
            className="w-full h-full object-cover object-top rounded-xl"
          />
        </div>

        {/* RIGHT — charcoal, content anchored to bottom */}
        <div className="bg-slate-900 flex flex-col justify-between px-7 py-8">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-medium">2026</p>
          <div className="space-y-4">
            <h2 className="text-xl lg:text-2xl font-bold text-white leading-tight tracking-tight">
              Turning data into clarity.
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              I build data workflows and transform complex datasets into actionable insights for better decision-making.
            </p>
            <a
              href="#projects"
              className="inline-block w-fit text-xs uppercase tracking-[0.18em] text-white border-b border-white pb-1 transition-opacity duration-200 hover:opacity-50"
            >
              View Projects →
            </a>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;