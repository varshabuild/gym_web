import {
  ArrowRight,
  Dumbbell,
  ShieldCheck,
  Flame,
  Users,
  Trophy,
  HeartPulse,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Dumbbell,
      title: "Premium training spaces",
      text: "Purpose-built workout zones with modern equipment for strength, endurance, and focused performance.",
    },
    {
      icon: ShieldCheck,
      title: "Expert coaching",
      text: "Certified trainers who guide members with better form, structured routines, and practical fitness support.",
    },
    {
      icon: Flame,
      title: "Result-driven culture",
      text: "A motivating gym atmosphere designed for consistency, discipline, and visible transformation.",
    },
  ];

  const stats = [
    { label: "Active Members", value: "2.5K+" },
    { label: "Expert Trainers", value: "20+" },
    { label: "Training Programs", value: "15+" },
    { label: "Transformation Focus", value: "100%" },
  ];

  const reasons = [
    "Premium equipment and clean training zones",
    "Expert coaching for fat loss, strength, and conditioning",
    "High-energy classes that improve consistency",
    "Modern gym experience with smart management support",
    "Serious but friendly environment focused on progress",
    "Flexible plans for different fitness goals and lifestyles",
  ];

  return (
    <div className="bg-[#fffaf7] text-slate-900">
      {/* Hero */}
     {/* ================= HERO ================= */}

<section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

  <div className="absolute inset-0">

    <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-[130px]" />

    <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[150px]" />

  </div>

  <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-28">

    <div className="grid items-center gap-16 lg:grid-cols-2">

      {/* LEFT */}

      <div>

        <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">

          ABOUT FITCORE

        </span>

        <h1 className="mt-8 font-['Space_Grotesk'] text-5xl font-black leading-tight lg:text-7xl">

          More Than

          <span className="block bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">

            A Gym.

          </span>

        </h1>

        <p className="mt-8 max-w-xl text-lg leading-9 text-slate-300">

          FitCore combines elite coaching, premium facilities, AI-powered

          progress tracking and a motivating community that helps people

          achieve long-term fitness success.

        </p>

        <div className="mt-10 flex flex-wrap gap-5">

          <a
            href="/plans"
            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-7 py-4 font-semibold text-white transition hover:scale-105"
          >
            Membership Plans
          </a>

          <a
            href="/contact"
            className="rounded-2xl border border-white/20 bg-white/5 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/10"
          >
            Contact Us
          </a>

        </div>

      </div>

      {/* RIGHT */}

      <div className="relative">

        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
          className="rounded-[40px] object-cover shadow-2xl"
          alt=""
        />

        <div className="absolute -bottom-8 left-10 rounded-3xl border border-white/10 bg-slate-900/80 p-6 backdrop-blur">

          <p className="text-5xl font-black text-cyan-400">

            2.5K+

          </p>

          <p className="mt-2 uppercase tracking-[0.3em] text-slate-400">

            Active Members

          </p>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* Values */}
    {/* ================= WHY FITCORE ================= */}

<section className="bg-slate-50 py-24">

  <div className="mx-auto max-w-7xl px-6">

    <div className="text-center">

      <span className="rounded-full bg-cyan-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-cyan-700">

        WHY CHOOSE US

      </span>

      <h2 className="mt-6 font-['Space_Grotesk'] text-5xl font-black text-slate-900">

        Built for Better Results

      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-600">

        Every detail at FitCore is designed to deliver an exceptional
        fitness experience—from expert coaching to world-class equipment
        and a supportive community.

      </p>

    </div>

    <div className="mt-16 grid gap-8 lg:grid-cols-3">

      {values.map((item) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="group rounded-[34px] border border-slate-200 bg-white p-8 shadow-lg transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
          >

            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-lg">

              <Icon className="h-9 w-9"/>

            </div>

            <h3 className="mt-8 font-['Space_Grotesk'] text-2xl font-bold text-slate-900">

              {item.title}

            </h3>

            <p className="mt-5 leading-8 text-slate-600">

              {item.text}

            </p>

            <div className="mt-8 flex items-center gap-2 font-semibold text-cyan-600">

              Learn More

              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-2"/>

            </div>

          </div>

        );

      })}

    </div>

    {/* Stats */}

    <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {stats.map((item) => (

        <div
          key={item.label}
          className="rounded-[30px] bg-white p-8 text-center shadow-lg"
        >

          <h3 className="font-['Space_Grotesk'] text-5xl font-black bg-gradient-to-r from-cyan-500 to-indigo-600 bg-clip-text text-transparent">

            {item.value}

          </h3>

          <p className="mt-3 uppercase tracking-[0.25em] text-slate-500">

            {item.label}

          </p>

        </div>

      ))}

    </div>

  </div>

</section>

      {/* Reasons */}
     {/* ================= MEMBER EXPERIENCE ================= */}

<section className="bg-gradient-to-b from-white to-slate-100 py-24">

  <div className="mx-auto max-w-7xl px-6">

    <div className="grid items-center gap-16 lg:grid-cols-2">

      {/* LEFT IMAGE */}

      <div className="relative">

        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
          alt="Gym Training"
          className="h-[650px] w-full rounded-[40px] object-cover shadow-2xl"
        />

        <div className="absolute bottom-8 left-8 rounded-3xl border border-white/20 bg-slate-900/80 p-6 backdrop-blur">

          <p className="text-4xl font-black text-cyan-400">

            100%

          </p>

          <p className="mt-2 uppercase tracking-[0.25em] text-slate-300">

            Member Satisfaction

          </p>

        </div>

      </div>

      {/* RIGHT CONTENT */}

      <div>

        <span className="rounded-full bg-cyan-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-cyan-700">

          MEMBER EXPERIENCE

        </span>

        <h2 className="mt-6 font-['Space_Grotesk'] text-5xl font-black text-slate-900">

          Everything You Need

          <span className="block bg-gradient-to-r from-cyan-500 to-indigo-600 bg-clip-text text-transparent">

            Under One Roof

          </span>

        </h2>

        <p className="mt-6 text-lg leading-9 text-slate-600">

          FitCore is more than a fitness center.
          We provide a complete ecosystem designed
          to help members stay motivated, train safely,
          and achieve lasting results.

        </p>

        <div className="mt-10 grid gap-5">

          {reasons.map((item) => (

            <div
              key={item}
              className="flex items-start gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white">

                <Users className="h-6 w-6"/>

              </div>

              <div>

                <h3 className="font-semibold text-slate-900">

                  {item}

                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">

                  Professional facilities, expert guidance and
                  a motivating environment built for long-term success.

                </p>

              </div>

            </div>

          ))}

        </div>

        <div className="mt-12">

          <a
            href="/plans"
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:scale-105"
          >

            Join FitCore Today

            <ArrowRight className="h-5 w-5"/>

          </a>

        </div>

      </div>

    </div>

  </div>

</section>  
    </div>
  );
}