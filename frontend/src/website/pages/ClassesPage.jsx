import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Users,
  CalendarDays,
} from "lucide-react";
import { getAllClasses } from "../../api/classApi";

export default function ClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoading(true);
        const data = await getAllClasses();
        console.log("Website classes data:", data);
        setClasses(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Classes page fetch error:", error);
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const featuredClass = classes[0];
  const otherClasses = classes.slice(1);
return (
  <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
    <section className="relative overflow-hidden pt-28 pb-24">

      {/* Background */}

      <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-indigo-200/30 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-200/30 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Hero */}

        <div className="max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-indigo-600">

            <span className="h-2 w-2 rounded-full bg-indigo-600" />

            Premium Training Programs

          </span>

          <h1 className="mt-8 font-['Space_Grotesk'] text-5xl font-bold leading-tight text-slate-900 lg:text-7xl">

            Discover Classes

            <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">

              That Match Your Goals

            </span>

          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-9 text-slate-600">

            From strength and endurance to functional movement and recovery,
            every session is designed by experienced coaches to help you
            train smarter, stay consistent, and achieve lasting results.

          </p>

        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[340px_minmax(0,1fr)]">

          {/* Sidebar */}

          <aside className="lg:sticky lg:top-24 lg:h-fit">

            <div className="rounded-[34px] border border-slate-200 bg-white p-8 shadow-xl">

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-indigo-600">

                WHY TRAIN WITH US

              </p>

              <h3 className="mt-5 font-['Space_Grotesk'] text-3xl font-bold text-slate-900">

                More Than Just
                Workouts

              </h3>

              <div className="mt-10 space-y-8">

                {[
                  {
                    title: "Professional Coaching",
                    text: "Certified trainers guide every session with proper techniques and personalized support.",
                  },
                  {
                    title: "Small Group Experience",
                    text: "Train alongside motivated members in a focused and energetic environment.",
                  },
                  {
                    title: "Performance Tracking",
                    text: "Stay accountable with structured routines that help you see measurable progress.",
                  },
                ].map((item) => (
                  <div key={item.title}>

                    <h4 className="text-lg font-semibold text-slate-900">

                      {item.title}

                    </h4>

                    <p className="mt-3 text-sm leading-7 text-slate-600">

                      {item.text}

                    </p>

                  </div>
                ))}

              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">

                <div className="rounded-3xl bg-slate-50 p-5">

                  <p className="text-4xl font-black text-slate-900">

                    {classes.length}+

                  </p>

                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">

                    Classes

                  </p>

                </div>

                <div className="rounded-3xl bg-slate-50 p-5">

                  <p className="text-4xl font-black text-slate-900">

                    All

                  </p>

                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">

                    Levels

                  </p>

                </div>

              </div>

              <a
                href="/contact"
                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-6 py-4 text-sm font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-indigo-300"
              >

                Book Free Trial

                <ArrowRight className="h-5 w-5" />

              </a>

            </div>

          </aside>

          {/* Right Side */}
<div className="space-y-8">

  {loading ? (
    <div className="rounded-[34px] border border-slate-200 bg-white p-16 text-center shadow-xl">

      <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

      <h3 className="mt-6 text-2xl font-bold text-slate-900">

        Loading Classes...

      </h3>

      <p className="mt-3 text-slate-500">

        Preparing your training programs.

      </p>

    </div>

  ) : classes.length === 0 ? (

    <div className="rounded-[34px] border border-dashed border-slate-300 bg-white p-16 text-center shadow-lg">

      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-100 text-indigo-600">

        <Users className="h-10 w-10"/>

      </div>

      <h2 className="mt-8 font-['Space_Grotesk'] text-4xl font-bold">

        New Classes Coming Soon

      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-9 text-slate-600">

        We're preparing exciting training programs.
        Check back soon or contact our team for
        upcoming schedules.

      </p>

      <div className="mt-10 flex justify-center gap-5">

        <a
          href="/contact"
          className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-7 py-4 font-semibold text-white transition hover:scale-105"
        >
          Contact Us
        </a>

        <a
          href="/plans"
          className="rounded-2xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
        >
          Membership Plans
        </a>

      </div>

    </div>

  ) : (

    <>

      {/* Featured */}

      <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-xl">

        <div className="bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 p-10 text-white">

          <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em]">

            Featured Session

          </span>

          <h2 className="mt-6 font-['Space_Grotesk'] text-5xl font-bold">

            {featuredClass.name}

          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-white/90">

            {featuredClass.description ||
              "Expert-designed training session focused on strength, endurance, mobility, and sustainable fitness."}

          </p>

        </div>

        <div className="grid gap-5 p-8 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-3xl bg-slate-50 p-6">

            <Clock3 className="h-6 w-6 text-indigo-600"/>

            <h4 className="mt-4 font-semibold">

              Duration

            </h4>

            <p className="mt-2 text-slate-600">

              {featuredClass.duration || "Flexible"}

            </p>

          </div>

          <div className="rounded-3xl bg-slate-50 p-6">

            <Users className="h-6 w-6 text-cyan-600"/>

            <h4 className="mt-4 font-semibold">

              Skill Level

            </h4>

            <p className="mt-2 text-slate-600">

              {featuredClass.level || "All Levels"}

            </p>

          </div>

          <div className="rounded-3xl bg-slate-50 p-6">

            <CalendarDays className="h-6 w-6 text-indigo-600"/>

            <h4 className="mt-4 font-semibold">

              Schedule

            </h4>

            <p className="mt-2 text-slate-600">

              {featuredClass.schedule || "Available Daily"}

            </p>

          </div>

          <div className="rounded-3xl bg-slate-50 p-6">

            <CheckCircle2 className="h-6 w-6 text-cyan-600"/>

            <h4 className="mt-4 font-semibold">

              Coach

            </h4>

            <p className="mt-2 text-slate-600">

              {featuredClass.trainer || "Certified Trainer"}

            </p>

          </div>

        </div>

        <div className="flex flex-wrap gap-4 px-8 pb-8">

          <a
            href="/contact"
            className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-7 py-4 font-semibold text-white transition hover:scale-105"
          >

            Reserve Your Spot

          </a>

          <a
            href="/plans"
            className="rounded-2xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:bg-slate-100"
          >

            View Memberships

          </a>

        </div>

      </div>

    </>

  )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}