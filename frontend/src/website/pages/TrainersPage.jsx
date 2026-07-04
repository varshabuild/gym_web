import { useEffect, useState } from "react";
import {
  ArrowRight,
  Dumbbell,
  ShieldCheck,
  Trophy,
  Users,
  Star,
  Award,
  Mail,
  Phone,
} from "lucide-react";
import { getAllTrainers } from "../../api/trainerApi";

const getImageUrl = (path, name = "Trainer") => {
  if (!path) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name
    )}&background=f3f4f6&color=111827&size=400`;
  }
  if (path.startsWith("http")) return path;
  return `http://localhost:5000${path}`;
};

export default function TrainersPage() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const data = await getAllTrainers();
        setTrainers(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Trainer fetch error:", error);
      }
    };

    fetchTrainers();
  }, []);

  const highlights = [
    {
      icon: Dumbbell,
      title: "Specialized guidance",
      text: "Our coaches help members train smarter with better form, focus, and structure.",
    },
    {
      icon: ShieldCheck,
      title: "Professional support",
      text: "From beginners to advanced members, trainers provide support tailored to each goal.",
    },
    {
      icon: Trophy,
      title: "Transformation mindset",
      text: "Every trainer is committed to helping members stay consistent and achieve visible results.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-slate-900">
    {/* ================= HERO ================= */}
<section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4 pb-20 pt-28 sm:px-6 lg:px-8">

  {/* Background */}
  <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-indigo-300/20 blur-[140px]" />
  <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-[150px]" />

  <div className="relative mx-auto max-w-7xl">

    <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">

      {/* LEFT */}
      <div>

        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600 shadow-sm">

          <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />

          Professional Coaches

        </span>

        <h1 className="mt-8 font-['Space_Grotesk'] text-5xl font-bold leading-tight text-slate-900 lg:text-7xl">

          Meet Experts

          <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">

            Who Inspire Progress

          </span>

        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-600">

          Our certified coaches combine experience, modern training methods,
          and personalized guidance to help every member build confidence,
          improve performance, and achieve sustainable results.

        </p>

        <div className="mt-10 flex flex-wrap gap-5">

          <a
            href="/plans"
            className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-7 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
          >
            Explore Memberships
          </a>

          <a
            href="/contact"
            className="rounded-2xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-slate-50"
          >
            Talk With Us
          </a>

        </div>

      </div>

      {/* RIGHT */}
      <div className="grid gap-5">

        {highlights.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="group rounded-[30px] border border-white/60 bg-white/70 p-7 shadow-xl backdrop-blur transition duration-300 hover:-translate-y-2"
            >

              <div className="flex items-start gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg">

                  <Icon className="h-7 w-7" />

                </div>

                <div>

                  <h3 className="font-['Space_Grotesk'] text-xl font-bold text-slate-900">

                    {item.title}

                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">

                    {item.text}

                  </p>

                </div>

              </div>

            </div>

          );

        })}

      </div>

    </div>

    {/* Floating Stats */}

    <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {[
        {
          value: `${trainers.length || 0}+`,
          label: "Certified Coaches",
        },
        {
          value: "12+",
          label: "Training Styles",
        },
        {
          value: "98%",
          label: "Client Satisfaction",
        },
        {
          value: "Daily",
          label: "Personal Support",
        },
      ].map((item) => (

        <div
          key={item.label}
          className="rounded-[28px] border border-white bg-white/80 p-7 text-center shadow-lg backdrop-blur transition hover:-translate-y-2"
        >

          <h3 className="font-['Space_Grotesk'] text-4xl font-bold text-slate-900">

            {item.value}

          </h3>

          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">

            {item.label}

          </p>

        </div>

      ))}

    </div>

  </div>

</section>

      {/* TRAINERS GRID */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-500">
              Meet Our Team
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Dedicated professionals behind every member transformation
            </h2>
            <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
              Our trainers are here to bring motivation, practical knowledge,
              and personalized guidance so members can train with confidence.
            </p>
          </div>

        {trainers.map((trainer) => (
  <div
    key={trainer._id}
    className="group overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-xl transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
  >
    {/* Image */}
    <div className="relative overflow-hidden">

      <img
        src={getImageUrl(trainer.image, trainer.name)}
        alt={trainer.name}
        className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-transparent" />

      <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 backdrop-blur">

        {trainer.specialization || "Fitness Coach"}

      </div>

      <div className="absolute bottom-6 left-6">

        <h3 className="font-['Space_Grotesk'] text-3xl font-bold text-white">

          {trainer.name}

        </h3>

        <p className="mt-2 text-sm text-white/80">

          {trainer.experience || "Certified Trainer"}

        </p>

      </div>

    </div>

    {/* Content */}
    <div className="p-7">

      <p className="leading-8 text-slate-600">

        {trainer.bio ||
          trainer.description ||
          "Helping members improve strength, endurance, mobility and confidence through structured coaching."}

      </p>

      {/* Rating */}

      {(trainer.rating ?? 0) > 0 && (

        <div className="mt-6 flex items-center gap-2">

          {[...Array(5)].map((_, i) => (

            <Star
              key={i}
              className={`h-5 w-5 ${
                i < Math.floor(Number(trainer.rating))
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-slate-300"
              }`}
            />

          ))}

          <span className="ml-2 font-semibold text-slate-700">

            {trainer.rating}

          </span>

        </div>

      )}

      {/* Stats */}

      <div className="mt-8 grid grid-cols-2 gap-4">

        <div className="rounded-3xl bg-slate-50 p-5 text-center">

          <h4 className="text-3xl font-bold text-indigo-600">

            {trainer.assignedMembers || 0}

          </h4>

          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">

            Members

          </p>

        </div>

        <div className="rounded-3xl bg-slate-50 p-5 text-center">

          <h4 className="text-3xl font-bold text-cyan-600">

            {trainer.sessionsCompleted || 0}

          </h4>

          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">

            Sessions

          </p>

        </div>

      </div>

      {/* Certificates */}

      {trainer.certifications?.length > 0 && (

        <div className="mt-7 flex flex-wrap gap-2">

          {trainer.certifications.map((cert, index) => (

            <span
              key={index}
              className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-indigo-700"
            >
              {cert}
            </span>

          ))}

        </div>

      )}

      {/* Contact */}

      <div className="mt-8 space-y-3 border-t border-slate-200 pt-6">

        {trainer.email && (

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-indigo-100 p-2">

              <Mail className="h-4 w-4 text-indigo-600" />

            </div>

            <span className="truncate text-sm text-slate-700">

              {trainer.email}

            </span>

          </div>

        )}

        {trainer.phone && (

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-cyan-100 p-2">

              <Phone className="h-4 w-4 text-cyan-600" />

            </div>

            <span className="text-sm text-slate-700">

              {trainer.phone}

            </span>

          </div>

        )}

      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700">

          Available

        </span>

        <a
          href="/contact"
          className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-105"
        >
          Book Session
        </a>

      </div>

    </div>
  </div>
))}
        </div>
      </section>

      {/* EXTRA SECTION */}
     {/* ================= WHY TRAIN WITH US ================= */}

<section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50 px-4 py-24 sm:px-6 lg:px-8">

  <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-[140px]" />
  <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-200/30 blur-[140px]" />

  <div className="relative mx-auto max-w-7xl">

    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

      {/* LEFT */}

      <div>

        <span className="rounded-full border border-indigo-200 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600 shadow">

          WHY CHOOSE OUR COACHES

        </span>

        <h2 className="mt-7 font-['Space_Grotesk'] text-5xl font-bold leading-tight text-slate-900">

          Personalized Coaching

          <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">

            Built Around You

          </span>

        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600">

          Every fitness journey is different. Our coaches focus on
          understanding your goals, tracking your progress,
          and creating training experiences that help you improve
          consistently with confidence.

        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">

          {[
            {
              title: "Personal Attention",
              text: "Individual coaching tailored to your fitness level."
            },
            {
              title: "Performance Tracking",
              text: "Measure improvement through structured sessions."
            },
            {
              title: "Modern Training",
              text: "Latest workout techniques for sustainable growth."
            },
            {
              title: "Motivating Environment",
              text: "Positive coaching that keeps you consistent."
            }
          ].map((item) => (

            <div
              key={item.title}
              className="rounded-[28px] border border-white bg-white p-6 shadow-lg transition hover:-translate-y-2"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white">

                <ShieldCheck className="h-5 w-5" />

              </div>

              <h3 className="mt-5 font-['Space_Grotesk'] text-xl font-bold text-slate-900">

                {item.title}

              </h3>

              <p className="mt-3 leading-7 text-slate-600">

                {item.text}

              </p>

            </div>

          ))}

        </div>

      </div>

      {/* RIGHT IMAGE */}

      <div className="relative">

        <div className="absolute -right-5 -top-5 h-full w-full rounded-[36px] bg-gradient-to-br from-indigo-500 to-cyan-500 opacity-20 blur-xl" />

        <div className="relative overflow-hidden rounded-[36px] shadow-2xl">

          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80"
            alt="Professional Trainer"
            className="h-[680px] w-full object-cover transition duration-700 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-transparent" />

          <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-white/15 p-6 backdrop-blur-lg">

            <h3 className="font-['Space_Grotesk'] text-3xl font-bold text-white">

              Guided by Professionals

            </h3>

            <p className="mt-3 leading-7 text-white/90">

              Experience personalized coaching,
              structured progress tracking,
              and continuous support throughout
              your fitness journey.

            </p>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>
    </div>
  );
}