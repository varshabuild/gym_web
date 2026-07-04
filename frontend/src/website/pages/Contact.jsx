import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowRight
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Membership Plan",
    message: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setSuccessMessage("");
  setErrorMessage("");

  if (!formData.name.trim()) {
    setErrorMessage("Please enter your full name.");
    return;
  }

  if (!formData.email.trim()) {
    setErrorMessage("Please enter your email address.");
    return;
  }

  if (!formData.message.trim()) {
    setErrorMessage("Please enter your message.");
    return;
  }

  try {
    setSubmitting(true);

    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.service,
        message: formData.message
      })
    });

    const contentType = response.headers.get("content-type") || "";
    const rawText = await response.text();

    let result = {};

    if (rawText) {
      if (contentType.includes("application/json")) {
        result = JSON.parse(rawText);
      } else {
        throw new Error(
          `Invalid response from server. Check /api/inquiries route. Response starts with: ${rawText.slice(0, 80)}`
        );
      }
    }

    if (!response.ok) {
      throw new Error(result.message || "Failed to send inquiry");
    }

    setSuccessMessage("Inquiry sent successfully. Our team will contact you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "Membership Plan",
      message: ""
    });
  } catch (error) {
    console.error("Inquiry submit error:", error);
    setErrorMessage(error.message || "Something went wrong. Please try again.");
  } finally {
    setSubmitting(false);
  }
};

  return (
 <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">

<section className="relative overflow-hidden pt-32 pb-24">

    {/* Background */}

    <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-[140px]" />
    <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-200/30 blur-[140px]" />

    <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Hero */}

        <div className="max-w-4xl">

            <span className="inline-flex items-center rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-indigo-600">

                CONTACT FITCORE

            </span>

            <h1 className="mt-8 font-['Space_Grotesk'] text-5xl font-bold leading-tight text-slate-900 lg:text-7xl">

                Let's Build

                <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">

                    Your Fitness Journey

                </span>

            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-9 text-slate-600">

                Whether you're looking for memberships,
                personal coaching, or training programs,
                our experts are ready to guide you toward
                your fitness goals.

            </p>

        </div>

        {/* Contact + Form */}

        <div className="mt-20 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">

            {/* Left Card */}

            <div className="rounded-[35px] border border-slate-200 bg-white p-10 shadow-xl">

                <h2 className="font-['Space_Grotesk'] text-3xl font-bold">

                    Visit Our Fitness Hub

                </h2>

                <p className="mt-4 leading-8 text-slate-600">

                    We'd love to meet you.
                    Visit our facility, explore our
                    premium equipment, and speak with
                    one of our fitness consultants.

                </p>

                <div className="mt-10 space-y-6">

                    <div className="flex gap-5">

                        <div className="rounded-2xl bg-indigo-100 p-4 text-indigo-600">

                            <MapPin />

                        </div>

                        <div>

                            <h4 className="font-semibold text-slate-900">

                                Location

                            </h4>

                            <p className="mt-2 text-slate-600">

                                123 Premium Fitness Street
                                <br />
                                New Delhi

                            </p>

                        </div>

                    </div>

                    <div className="flex gap-5">

                        <div className="rounded-2xl bg-cyan-100 p-4 text-cyan-600">

                            <Phone />

                        </div>

                        <div>

                            <h4 className="font-semibold">

                                Phone

                            </h4>

                            <p className="mt-2 text-slate-600">

                                +91 98765 43210

                            </p>

                        </div>

                    </div>

                    <div className="flex gap-5">

                        <div className="rounded-2xl bg-indigo-100 p-4 text-indigo-600">

                            <Mail />

                        </div>

                        <div>

                            <h4 className="font-semibold">

                                Email

                            </h4>

                            <p className="mt-2 text-slate-600">

                                hello@fitcore.com

                            </p>

                        </div>

                    </div>

                    <div className="flex gap-5">

                        <div className="rounded-2xl bg-cyan-100 p-4 text-cyan-600">

                            <Clock3 />

                        </div>

                        <div>

                            <h4 className="font-semibold">

                                Working Hours

                            </h4>

                            <p className="mt-2 leading-8 text-slate-600">

                                Monday – Friday
                                <br />
                                6:00 AM – 10:00 PM

                                <br /><br />

                                Saturday
                                <br />
                                7:00 AM – 9:00 PM

                                <br /><br />

                                Sunday
                                <br />
                                8:00 AM – 6:00 PM

                            </p>

                        </div>

                    </div>

                </div>

            </div>

            {/* Form */}

            <div className="rounded-[35px] border border-slate-200 bg-white p-10 shadow-xl">

                <span className="rounded-full bg-cyan-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-700">

                    BOOK A CONSULTATION

                </span>

                <h2 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold">

                    Tell Us About

                    <span className="block text-indigo-600">

                        Your Fitness Goals

                    </span>

                </h2>

                <p className="mt-5 leading-8 text-slate-600">

                    Complete the form below and our team
                    will contact you with membership options,
                    coaching recommendations, and personalized guidance.

                </p>

              <form className="mt-8" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8f9fb] px-4 py-3 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-red-300 focus:bg-white"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8f9fb] px-4 py-3 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-red-300 focus:bg-white"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8f9fb] px-4 py-3 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-red-300 focus:bg-white"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-[#f8f9fb] px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-red-300 focus:bg-white"
                    >
                      <option value="Membership Plan">Membership Plan</option>
                      <option value="Classes">Classes</option>
                      <option value="Personal Training">Personal Training</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Message
                    </label>
                    <textarea
                      rows="6"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your fitness goal"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8f9fb] px-4 py-3 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-red-300 focus:bg-white"
                    />
                  </div>
                </div>

                {successMessage ? (
                  <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {successMessage}
                  </div>
                ) : null}

                {errorMessage ? (
                  <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMessage}
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition duration-300 hover:-translate-y-1 hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? "Sending..." : "Send Inquiry"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Visit the gym</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Take a tour of the facility, explore workout zones, and talk to our team directly.
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Choose a plan</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                We can help you select the membership that fits your schedule and goals.
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Join a class</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Explore our active sessions and find classes that keep your training routine exciting.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}