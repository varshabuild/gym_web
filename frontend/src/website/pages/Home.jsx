import { useEffect, useState } from "react";
import {
  ArrowRight,
  Dumbbell,
  ShieldCheck,
  Flame,
  Star,
  Clock3,
  Users,
  Trophy,
} from "lucide-react";
import { getAllTrainers } from "../../api/trainerApi";
import { getPlans } from "../../api/planApi";
import { getAllClasses } from "../../api/classApi";

const getImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `http://localhost:5000${path}`;
};

export default function Home() {
  const [trainers, setTrainers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trainerData, planData, classData] = await Promise.all([
          getAllTrainers(),
          getPlans(),
          getAllClasses(),
        ]);

        setTrainers(Array.isArray(trainerData) ? trainerData.slice(0, 4) : []);
        setPlans(Array.isArray(planData) ? planData.slice(0, 3) : []);
        setClasses(Array.isArray(classData) ? classData.slice(0, 4) : []);
      } catch (error) {
        console.error("Home page fetch error:", error);
      }
    };

    fetchData();
  }, []);

  const highlights = [
    {
      icon: Dumbbell,
      title: "Elite training zone",
      text: "Modern workout spaces designed for strength, endurance, and focused performance.",
    },
    {
      icon: ShieldCheck,
      title: "Certified coaches",
      text: "Professional trainers who help members stay safe, structured, and consistent.",
    },
    {
      icon: Flame,
      title: "Result-driven programs",
      text: "Plans created for fat loss, muscle gain, conditioning, and transformation.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fffaf7] text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,99,71,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(251,146,60,0.14),transparent_24%),linear-gradient(to_bottom,#fffaf7,#fff5ef)]" />
        <div className="absolute left-10 top-24 h-40 w-40 rounded-full bg-[#ff6b57]/15 blur-3xl animate-pulse" />
        <div className="absolute right-10 bottom-20 h-40 w-40 rounded-full bg-[#f59e0b]/10 blur-3xl animate-pulse" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-16">
         <div className="flex flex-col justify-center">

  

  {/* Heading */}

  <h1 className="mt-8 max-w-2xl font-['Space_Grotesk'] text-5xl font-bold leading-tight text-slate-900 lg:text-7xl">

    Push Beyond

    <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">

      Every Limit

    </span>

  </h1>

  {/* Description */}

  <p className="mt-8 max-w-xl text-lg leading-9 text-slate-600">

    Discover a smarter way to train with world-class equipment,
    certified coaches, personalized fitness plans, and an inspiring
    community that keeps you moving forward every day.

  </p>

  {/* Buttons */}

  <div className="mt-10 flex flex-wrap gap-5">

    <a
      href="/plans"
      className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-500 px-8 py-4 text-sm font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-indigo-300"
    >
      Start Your Journey
    </a>

    <a
      href="/about"
      className="rounded-2xl border border-slate-300 bg-white px-8 py-4 text-sm font-semibold text-slate-800 transition duration-300 hover:border-indigo-500 hover:text-indigo-600"
    >
      Discover More
    </a>

  </div>

  {/* Stats */}

  <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">

    {[
      {
        number: "3500+",
        label: "Members",
      },
      {
        number: "40+",
        label: "Experts",
      },
      {
        number: "18",
        label: "Programs",
      },
      {
        number: "12 Yrs",
        label: "Experience",
      },
    ].map((item) => (

      <div
        key={item.label}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
      >

        <h3 className="text-3xl font-bold text-slate-900">
          {item.number}
        </h3>

        <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">
          {item.label}
        </p>

      </div>

    ))}

  </div>

</div>

        <div className="relative flex items-center justify-center py-10">

  {/* Background Glow */}
  <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-indigo-100 via-blue-50 to-cyan-100 blur-3xl opacity-60"></div>

  <div className="relative w-full max-w-xl">

    {/* Main Image */}

    <div className="overflow-hidden rounded-[40px] shadow-2xl">

      <img
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
        alt="Fitness"
        className="h-[620px] w-full object-cover transition duration-700 hover:scale-105"
      />

    </div>

    {/* Experience Card */}

    <div className="absolute -left-8 top-10 rounded-3xl bg-white/90 backdrop-blur-xl p-6 shadow-2xl border border-white">

      <h3 className="text-4xl font-bold text-indigo-600">
        12+
      </h3>

      <p className="mt-2 text-sm uppercase tracking-widest text-slate-500">
        Years Experience
      </p>

    </div>

    {/* Rating Card */}

    <div className="absolute -right-8 top-36 rounded-3xl bg-white/90 backdrop-blur-xl p-6 shadow-2xl border border-white">

      <div className="flex items-center gap-2">

        <Star className="text-yellow-400 fill-yellow-400" size={22} />

        <span className="text-2xl font-bold text-slate-900">
          4.9
        </span>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Member Rating
      </p>

    </div>

    {/* Members Card */}

    <div className="absolute -left-6 bottom-24 rounded-3xl bg-white/90 backdrop-blur-xl p-6 shadow-2xl border border-white">

      <Users className="text-cyan-500 mb-3" size={28} />

      <h3 className="text-3xl font-bold text-slate-900">
        3500+
      </h3>

      <p className="text-sm text-slate-500">
        Active Members
      </p>

    </div>

    {/* Floating CTA */}

    <div className="absolute right-6 -bottom-8 rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-8 py-5 text-white shadow-2xl">

      <p className="text-xs uppercase tracking-[0.25em] opacity-80">
        START TODAY
      </p>

      <h3 className="mt-2 text-xl font-bold">
        Your Fitness Journey Begins Here
      </h3>

    </div>

  </div>

</div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
     <section className="relative bg-gradient-to-b from-white via-slate-50 to-white py-24">

  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Heading */}

    <div className="mx-auto max-w-3xl text-center">

      <span className="rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-indigo-600">
        WHY FITCORE
      </span>

      <h2 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold text-slate-900 lg:text-5xl">
        Fitness Designed Around
        <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
          Your Goals
        </span>
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        Every workout, every coach, and every program is built to help
        you train smarter, stay motivated, and achieve lasting results.
      </p>

    </div>

    {/* Cards */}

    <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

      {highlights.map((item) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
          >

            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100"></div>

            <div className="relative">

              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg transition duration-500 group-hover:rotate-6">

                <Icon size={28} />

              </div>

              <h3 className="mt-8 text-2xl font-bold text-slate-900">

                {item.title}

              </h3>

              <p className="mt-4 leading-8 text-slate-600">

                {item.text}

              </p>

              <button className="mt-8 font-semibold text-indigo-600 transition group-hover:translate-x-2">

                Learn More →

              </button>

            </div>

          </div>

        );

      })}

    </div>

    {/* Bottom Features */}

    <div className="mt-20 rounded-[35px] bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 p-10 text-white lg:flex lg:items-center lg:justify-between">

      <div>

        <h3 className="font-['Space_Grotesk'] text-3xl font-bold">
          Everything You Need To Stay Consistent
        </h3>

        <p className="mt-4 max-w-2xl text-indigo-100 leading-8">
          From personalized coaching and recovery guidance to modern
          training equipment, FITCORE provides everything required
          to build a healthier lifestyle.
        </p>

      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:mt-0">

        {[
          "Strength",
          "Cardio",
          "Nutrition",
          "Recovery",
          "Personal Coaching",
          "Group Sessions",
        ].map((item) => (

          <div
            key={item}
            className="rounded-2xl bg-white/15 px-5 py-4 text-center text-sm font-semibold backdrop-blur-md"
          >
            {item}
          </div>

        ))}

      </div>

    </div>

  </div>

</section>
      {/* TRAINERS */}
     <section className="relative bg-white py-28 overflow-hidden">

  <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-100 blur-[120px] opacity-40"></div>
  <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-cyan-100 blur-[120px] opacity-40"></div>

  <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

    {/* Heading */}

    <div className="flex flex-col items-center text-center">

      <span className="rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-indigo-600">
        EXPERT COACHES
      </span>

      <h2 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold text-slate-900 lg:text-5xl">

        Learn From Professionals
        <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
          Who Inspire Progress
        </span>

      </h2>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
        Every coach at FITCORE combines experience, motivation, and
        personalized guidance to help members reach their goals faster
        and train with confidence.
      </p>

    </div>

    {/* Cards */}

    <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

      {trainers.length > 0 ? (

        trainers.map((trainer) => {

          const trainerImage = getImageUrl(
            trainer.avatar || trainer.image
          );

          return (

            <div
              key={trainer._id}
              className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >

              <div className="relative overflow-hidden">

                <img
                  src={trainerImage}
                  alt={trainer.name}
                  className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>

                <div className="absolute bottom-6 left-6">

                  <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-lg">

                    {trainer.specialization || "Fitness Expert"}

                  </span>

                </div>

              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold text-slate-900">
                  {trainer.name}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">

                  {trainer.bio ||
                    trainer.description ||
                    "Helping individuals unlock their full potential through structured coaching, smart programming, and continuous motivation."}

                </p>

                <button className="mt-8 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-105">

                  View Profile

                </button>

              </div>

            </div>

          );

        })

      ) : (

        <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-16 text-center">

          <h3 className="text-2xl font-bold text-slate-800">
            Trainers Coming Soon
          </h3>

          <p className="mt-3 text-slate-500">
            We're expanding our coaching team. Check back shortly.
          </p>

        </div>

      )}

    </div>

    {/* Bottom CTA */}

    <div className="mt-20 flex flex-col items-center justify-between rounded-[35px] bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-10 py-10 text-center text-white lg:flex-row">

      <div>

        <h3 className="font-['Space_Grotesk'] text-3xl font-bold">
          Ready To Train With The Best?
        </h3>

        <p className="mt-3 text-indigo-100">
          Choose your coach and begin a personalized fitness journey today.
        </p>

      </div>

      <a
        href="/trainers"
        className="mt-8 rounded-2xl bg-white px-8 py-4 font-semibold text-indigo-600 transition hover:scale-105 lg:mt-0"
      >
        Explore Coaches →
      </a>

    </div>

  </div>

</section>

      {/* PLANS */}
     <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 py-28">

  {/* Background Blur */}
  <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-[120px]" />
  <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-cyan-200/30 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

    {/* Heading */}

    <div className="mx-auto max-w-3xl text-center">

      <span className="rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-indigo-600">
        MEMBERSHIPS
      </span>

      <h2 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold text-slate-900 lg:text-5xl">
        Invest In A
        <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
          Stronger Lifestyle
        </span>
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        Flexible memberships designed for every fitness level,
        from first-time beginners to experienced athletes.
      </p>

    </div>

    {/* Plans */}

    <div className="mt-20 grid gap-8 lg:grid-cols-3">

      {plans.length > 0 ? (

        plans.map((plan, index) => (

          <div
            key={plan._id}
            className={`relative overflow-hidden rounded-[35px] border transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl
            ${
              index === 1
                ? "border-indigo-500 bg-gradient-to-b from-indigo-600 to-blue-600 text-white scale-105"
                : "border-slate-200 bg-white"
            }`}
          >

            {index === 1 && (

              <div className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-600">
                MOST POPULAR
              </div>

            )}

            <div className="p-10">

              <h3 className={`text-3xl font-bold ${index === 1 ? "text-white" : "text-slate-900"}`}>
                {plan.name}
              </h3>

              <div className="mt-8 flex items-end">

                <span className={`text-6xl font-black ${index === 1 ? "text-white" : "text-slate-900"}`}>
                  ₹{plan.price}
                </span>

                <span className={`ml-2 text-lg ${index === 1 ? "text-indigo-100" : "text-slate-500"}`}>
                  / {plan.duration}
                </span>

              </div>

              <p className={`mt-6 leading-8 ${index === 1 ? "text-indigo-100" : "text-slate-600"}`}>
                {plan.description ||
                  "Designed to support your goals with premium facilities, expert coaching, and unlimited motivation."}
              </p>

              <div className="my-10 h-px bg-white/20"></div>

              <div className="space-y-5">

                {(plan.features || []).slice(0, 5).map((feature, i) => (

                  <div
                    key={i}
                    className="flex items-center gap-4"
                  >

                    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      index === 1
                        ? "bg-white/20"
                        : "bg-indigo-100"
                    }`}>
                      ✓
                    </div>

                    <span className={`${index === 1 ? "text-white" : "text-slate-700"}`}>
                      {feature}
                    </span>

                  </div>

                ))}

              </div>

              <a
                href="/plans"
                className={`mt-10 flex w-full items-center justify-center rounded-2xl py-4 font-semibold transition
                ${
                  index === 1
                    ? "bg-white text-indigo-600 hover:bg-slate-100"
                    : "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:scale-105"
                }`}
              >
                Get Started
              </a>

            </div>

          </div>

        ))

      ) : (

        <div className="col-span-3 rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">

          <h3 className="text-2xl font-bold text-slate-900">
            Membership Plans Coming Soon
          </h3>

          <p className="mt-3 text-slate-500">
            We're preparing flexible plans for every fitness journey.
          </p>

        </div>

      )}

    </div>

  </div>

</section>

      {/* CLASSES */}
     <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 py-28">

  <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-[120px]" />
  <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

    {/* Heading */}

    <div className="flex flex-col items-center text-center">

      <span className="rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-indigo-600">
        TRAINING PROGRAMS
      </span>

      <h2 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold text-slate-900 lg:text-5xl">

        Find The Program
        <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
          That Fits Your Journey
        </span>

      </h2>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">

        Every session is designed to help you improve endurance,
        build strength, increase flexibility, and stay motivated
        with expert-led coaching.

      </p>

    </div>

    {/* Program Cards */}

    <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {classes.length > 0 ? (

        classes.map((item) => {

          const classImage = getImageUrl(
            item.image || item.trainerImage || item.trainer?.avatar
          );

          return (

            <div
              key={item._id}
              className="group overflow-hidden rounded-[32px] bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >

              <div className="relative overflow-hidden">

                {classImage ? (

                  <img
                    src={classImage}
                    alt={item.name}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                ) : (

                  <div className="flex h-72 items-center justify-center bg-gradient-to-r from-indigo-500 to-cyan-500 text-6xl text-white">
                    💪
                  </div>

                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                <div className="absolute bottom-5 left-5">

                  <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md">

                    {item.level || "All Levels"}

                  </span>

                </div>

              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold text-slate-900">

                  {item.name || "Training Program"}

                </h3>

                <p className="mt-4 leading-7 text-slate-600">

                  {item.description ||
                    "A professionally designed training experience focused on improving performance, confidence, and long-term health."}

                </p>

                <div className="mt-8 flex items-center justify-between">

                  <div className="flex items-center gap-2 text-slate-500">

                    <Clock3 className="h-5 w-5 text-indigo-600" />

                    <span>
                      {item.time || item.duration || "60 Minutes"}
                    </span>

                  </div>

                  <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2 text-sm font-semibold text-white transition hover:scale-105">

                    Join

                  </button>

                </div>

              </div>

            </div>

          );

        })

      ) : (

        <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">

          <h3 className="text-2xl font-bold text-slate-900">

            Programs Coming Soon

          </h3>

          <p className="mt-3 text-slate-500">

            We're preparing exciting new training programs.
            Stay tuned!

          </p>

        </div>

      )}

    </div>

    {/* Bottom Banner */}

    <div className="mt-20 rounded-[35px] bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 p-10 text-white lg:flex lg:items-center lg:justify-between">

      <div>

        <h3 className="font-['Space_Grotesk'] text-3xl font-bold">

          Ready To Elevate Your Training?

        </h3>

        <p className="mt-4 max-w-2xl text-indigo-100 leading-8">

          Choose a program that matches your goals and start
          building healthier habits with guidance from our expert coaches.

        </p>

      </div>

      <a
        href="/classes"
        className="mt-8 inline-flex rounded-2xl bg-white px-8 py-4 font-semibold text-indigo-600 transition hover:scale-105 lg:mt-0"
      >
        Explore Programs →
      </a>

    </div>

  </div>

</section>

      
    </div>
  );
}