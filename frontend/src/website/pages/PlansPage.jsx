import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getPlans } from "../../api/planApi";

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const data = await getPlans();
        setPlans(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Plans fetch error:", error);
        setPlans([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-slate-900">
      <section className="px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
            {/* LEFT PANEL */}
           {/* LEFT PANEL */}
<aside className="lg:sticky lg:top-24 lg:h-fit">
  <div className="overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-xl">

    <div className="bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-500 p-8 text-white">
      <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em]">
        Membership Plans
      </span>

      <h1 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold leading-tight">
        Choose the
        <span className="block">Perfect Plan</span>
      </h1>

      <p className="mt-5 text-white/90 leading-8">
        Flexible memberships designed for beginners,
        fitness enthusiasts and advanced athletes.
      </p>
    </div>

    <div className="p-8">

      <div className="space-y-5">

        {[
          "Unlimited gym access",
          "Professional guidance",
          "Modern training facilities",
          "Flexible membership options",
        ].map((item) => (
          <div key={item} className="flex items-start gap-3">

            <div className="mt-1 rounded-full bg-indigo-100 p-1">
              <CheckCircle2 className="h-4 w-4 text-indigo-600" />
            </div>

            <span className="text-sm text-slate-700">
              {item}
            </span>

          </div>
        ))}

      </div>

      <div className="mt-8 rounded-3xl bg-slate-100 p-5 text-center">

        <h3 className="text-3xl font-bold text-slate-900">
          {plans.length}+
        </h3>

        <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-500">
          Active Plans
        </p>

      </div>

      <a
        href="/contact"
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 px-6 py-4 font-semibold text-white transition hover:scale-105"
      >
        Get Started
        <ArrowRight className="h-4 w-4" />
      </a>

    </div>

  </div>
</aside>
            {/* RIGHT CONTENT */}
            <div>
              {loading ? (
                <div className="rounded-[2rem] border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
                  Loading plans...
                </div>
              ) : plans.length === 0 ? (
                <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500 shadow-sm">
                  No plans available right now.
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {plans.map((plan) => {
                    const features = Array.isArray(plan?.features)
                      ? plan.features.filter(Boolean)
                      : [];

                    const included = Array.isArray(plan?.included)
                      ? plan.included.filter(Boolean)
                      : [];

                    const highlights = Array.isArray(plan?.highlights)
                      ? plan.highlights.filter(Boolean)
                      : [];

                    const accentColor = plan?.color || "#ef4444";

                    return (
                      <div
                        key={plan._id}
                        className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div
                          className="absolute inset-x-0 top-0 h-1.5"
                          style={{ backgroundColor: accentColor }}
                        />

                        <div className="flex h-full flex-col">
                          <div className="mb-5">
                            <h2 className="text-2xl font-bold text-slate-900">
                              {plan.name || "Membership Plan"}
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                              {plan.duration || "1 Month"}
                            </p>
                          </div>

                          <div className="mb-5 flex items-end gap-2">
                            <span className="text-4xl font-black tracking-tight text-slate-900">
                              ₹{Number(plan.price || 0).toFixed(0)}
                            </span>
                            <span className="pb-1 text-sm text-slate-500">
                              / {plan.duration || "month"}
                            </span>
                          </div>

                          {plan.description && (
                            <p className="mb-5 text-sm leading-7 text-slate-600">
                              {plan.description}
                            </p>
                          )}

                          {highlights.length > 0 && (
                            <div className="mb-5 flex flex-wrap gap-2">
                              {highlights.map((tag, index) => (
                                <span
                                  key={index}
                                  className="rounded-full border border-red-100 bg-red-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-red-500"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {included.length > 0 && (
                            <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                                Included
                              </p>
                              <ul className="space-y-2">
                                {included.map((item, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm text-slate-700"
                                  >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {features.length > 0 && (
                            <div className="mb-6">
                              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                                Features
                              </p>
                              <ul className="space-y-2">
                                {features.map((feature, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm text-slate-700"
                                  >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <a
                            href="/contact"
                            className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:opacity-90"
                            style={{ backgroundColor: accentColor }}
                          >
                            {plan.buttonText || "Choose Plan"}
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}