"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft, Share2, Heart, MapPin, Star, BadgeCheck, Calendar,
  MessageSquare, Award, Briefcase, Building2, Clock
} from "lucide-react";

/* ─────────────────────────  Helpers  ───────────────────────── */

const GradientCTA = ({
  children, icon: Icon,
}: { children: React.ReactNode; icon?: any }) => {
  const params = useParams();
  const id = (params as { id?: string })?.id;
  const href = id ? `/book?id=${id}` : "/book";
  return (
    <Link href={href}>
      <motion.button
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="relative inline-flex w-full h-12 items-center justify-center gap-2 rounded-xl
                   bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-semibold
                   shadow hover:shadow-md transition"
      >
        {/* soft glow under button like screenshot */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-2 -bottom-2 h-6 rounded-xl
                     bg-gradient-to-b from-indigo-500/0 to-indigo-500/35 blur-md"
        />
        <span className="relative inline-flex items-center gap-2">
          {Icon ? <Icon className="h-5 w-5" /> : null}
          {children}
        </span>
      </motion.button>
    </Link>
  );
};

const GhostCTA = ({ children, icon: Icon }:{children:React.ReactNode; icon?:any}) => (
  <Link href="#contact">
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex w-full h-12 items-center justify-center gap-2 rounded-xl
                 border border-slate-200 bg-white text-slate-900 font-semibold
                 shadow-[inset_0_0_0_1px_rgba(255,255,255,.6),0_1px_0_0_rgba(15,23,42,.04)]
                 hover:bg-slate-50 transition"
    >
      {Icon ? <Icon className="h-5 w-5" /> : null}
      {children}
    </motion.button>
  </Link>
);

const StatRow = ({ label, value }:{label:string; value:string}) => (
  <div className="flex items-center justify-between py-3 text-slate-600">
    <span>{label}:</span>
    <span className="font-medium text-slate-900">{value}</span>
  </div>
);

const Pill = ({ children, color="green" }:{children:React.ReactNode; color?: "green"|"violet"}) => {
  const map = {
    green: "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200",
    violet: "bg-violet-600 text-white",
  } as const;
  return (
    <span className={`inline-flex items-center gap-2 h-7 px-3 rounded-full text-sm font-medium ${map[color]}`}>
      {color==="green" ? <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> : <Clock className="h-3.5 w-3.5" />}
      {children}
    </span>
  );
};
const BackPill = ({ href="/consultants" }: { href?: string }) => (
  <motion.a
    href={href}
    whileHover={{ y: -1, scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white
               px-4 h-10 text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900
               focus:outline-none focus:ring-2 focus:ring-blue-500/30"
  >
    <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-100">
      <ArrowLeft className="h-4 w-4" />
    </span>
    <span className="font-medium">Back to Consultants</span>
  </motion.a>
);
/* ─────────────────────────  Page  ───────────────────────── */

export default function ConsultantProfilePage() {
  // simple tab state (About / Experience / Reviews)
  const [tab, setTab] = useState<"About"|"Experience"|"Reviews">("About");

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 pt-16 md:pt-20 pb-14 md:pb-16">
      {/* Back link */}
      {/* Back link */}
<BackPill href="/consultants" />


      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header card */}
          <section className="rounded-2xl bg-white border border-slate-200 shadow-sm relative">
            <div className="p-5 md:p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-4 md:gap-6 w-full">
                  {/* Avatar with ring + status */}
                  <div className="relative shrink-0">
                    <div className="h-24 w-24 md:h-28 md:w-28 rounded-full bg-gradient-to-br from-indigo-100 to-blue-50 grid place-items-center ring-4 ring-white shadow">
                      <span className="text-3xl font-semibold text-indigo-700">DSJ</span>
                    </div>
                    <span className="absolute bottom-2 right-1 h-5 w-5 rounded-full bg-emerald-500 ring-2 ring-white" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Dr. Sarah Johnson</h1>
                      <BadgeCheck className="h-5 w-5 text-indigo-500" />
                    </div>
                    <div className="text-blue-700 font-semibold mt-1">Business Strategy</div>

                    <div className="mt-3 flex flex-wrap items-center gap-3 md:gap-4 text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="font-semibold text-slate-900">4.9</span>
                        <span className="text-slate-500">(127 reviews)</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" />
                        New York, NY
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <Pill color="green">Available Now</Pill>
                    </div>

                    <div className="mt-6 flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full border-4 border-emerald-500" />
                      <span className="text-blue-700 font-bold text-2xl">$ 150</span>
                      <span className="text-slate-600 font-medium">/hour</span>
                    </div>
                  </div>
                </div>

                {/* Top-right icons */}
                <div className="flex items-center gap-3 md:gap-4 text-slate-500 md:self-auto self-end mt-3 md:mt-0">
                  <Link href="#favorites">
                    <button className="p-2 rounded-xl hover:bg-slate-50"><Heart className="h-5 w-5" /></button>
                  </Link>
                  <Link href="#share">
                    <button className="p-2 rounded-xl hover:bg-slate-50"><Share2 className="h-5 w-5" /></button>
                  </Link>
                </div>
              </div>

              <p className="mt-6 text-slate-700 leading-relaxed max-w-4xl">
                Expert in business strategy and digital transformation with Fortune 500 companies.
                Specialized in scaling startups and optimizing operational efficiency.
              </p>
            </div>

            {/* subtle drop shadow bottom like screenshot */}
            <div className="pointer-events-none h-4 rounded-b-2xl bg-gradient-to-b from-slate-100 to-transparent" />
          </section>

          {/* Tabs */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="px-3 md:px-6 pt-3">
              <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 overflow-x-auto whitespace-nowrap">
                {(["About","Experience","Reviews"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`h-10 px-4 md:px-6 rounded-xl font-semibold transition
                                ${tab===t ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" :
                                            "text-slate-600 hover:text-slate-900"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 md:p-8">
              {tab === "About" && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
                      <Award className="h-5 w-5 text-indigo-500" />
                      Education & Expertise
                    </h3>

                    <div className="mt-4">
                      <div className="text-slate-800 font-semibold">Specializations</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {["Business Strategy","Strategic Planning","Business Development","Market Analysis"].map(tag => (
                          <span key={tag}
                            className={`inline-flex items-center h-8 px-3 rounded-full text-sm font-semibold
                                        ${tag==="Business Strategy"
                                          ? "bg-violet-600 text-white"
                                          : "bg-white text-slate-700 border border-slate-200"}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="text-slate-800 font-semibold">Certifications</div>
                      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-2">
                        <li>Certified Management Consultant (CMC)</li>
                        <li>Lean Six Sigma Black Belt</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {tab === "Experience" && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-indigo-500" />
                      Professional Experience
                    </h3>

                    <div className="mt-5 border-l-2 border-slate-200 pl-6 space-y-8">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="font-semibold text-slate-900">Senior Business Consultant</div>
                          <div className="text-slate-500">2018 - Present</div>
                        </div>
                        <Link href="#company" className="text-blue-700 font-semibold inline-flex items-center gap-2">
                          <Building2 className="h-4 w-4" /> McKinsey &amp; Company
                        </Link>
                        <p className="mt-2 text-slate-700">
                          Led strategic initiatives for Fortune 500 companies, specializing in digital transformation
                          and operational efficiency improvements.
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <div className="font-semibold text-slate-900">Strategy Manager</div>
                          <div className="text-slate-500">2015 - 2018</div>
                        </div>
                        <Link href="#company" className="text-blue-700 font-semibold inline-flex items-center gap-2">
                          <Building2 className="h-4 w-4" /> Boston Consulting Group
                        </Link>
                        <p className="mt-2 text-slate-700">
                          Managed cross-functional teams to deliver strategic solutions for clients across various industries.
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <div className="font-semibold text-slate-900">Business Analyst</div>
                          <div className="text-slate-500">2012 - 2015</div>
                        </div>
                        <Link href="#company" className="text-blue-700 font-semibold inline-flex items-center gap-2">
                          <Building2 className="h-4 w-4" /> Deloitte Consulting
                        </Link>
                        <p className="mt-2 text-slate-700">
                          Conducted market research and competitive analysis to support strategic decision-making.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {tab === "Reviews" && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
                      <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                      Client Reviews
                    </h3>
                    <div className="text-2xl font-semibold text-slate-900">
                      4.9 <Star className="inline h-5 w-5 fill-amber-400 text-amber-400 ml-1" />
                    </div>
                  </div>

                  {/* Review items */}
                  <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
                    {[
                      {
                        name: "John Smith",
                        when: "2 weeks ago",
                        text: "Exceptional consultation! Really helped clarify our business strategy and provided actionable insights.",
                        stars: 5,
                        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=96&auto=format&fit=crop"
                      },
                      {
                        name: "Emma Wilson",
                        when: "1 month ago",
                        text: "Professional, knowledgeable, and patient. Highly recommend for anyone looking to scale their business.",
                        stars: 5,
                        avatar: undefined
                      },
                      {
                        name: "Michael Brown",
                        when: "2 months ago",
                        text: "Great insights and practical advice. The consultation exceeded my expectations.",
                        stars: 4,
                        avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=96&auto=format&fit=crop"
                      },
                    ].map((r, idx) => (
                      <div key={idx} className="p-5 md:p-6 flex items-start gap-4">
                        <div className="h-11 w-11 rounded-full bg-slate-200 overflow-hidden grid place-items-center">
                          {r.avatar ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={r.avatar} alt={r.name} className="h-full w-full object-cover" />
                          ) : (
                            <span className="text-slate-700 font-semibold text-sm">
                              {r.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div className="font-semibold text-slate-900">{r.name}</div>
                            <div className="text-slate-500">{r.when}</div>
                          </div>
                          <div className="mt-1 text-amber-400">
                            {"★".repeat(r.stars)}<span className="text-slate-300">{"★".repeat(5-r.stars)}</span>
                          </div>
                          <p className="mt-2 text-slate-700">{r.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
              <div className="text-3xl font-extrabold text-blue-700">$150
                <span className="text-slate-600 text-xl font-semibold">/hour</span>
              </div>
              <div className="text-slate-600 mt-1">Professional consultation</div>

              <div className="mt-5">
                <GradientCTA icon={Calendar}>Book Consultation</GradientCTA>
              </div>
              <div className="mt-3">
                <GhostCTA icon={MessageSquare}>Send Message</GhostCTA>
              </div>

              <div className="mt-6 border-t border-slate-200" />
              <div className="mt-1">
                <StatRow label="Response time" value="Within 2 hours" />
                <StatRow label="Experience" value="12+ years" />
                <StatRow label="Consultations" value="500+" />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Award className="h-5 w-5 text-indigo-500" />
                Top Rated Consultant
              </div>
              <p className="mt-2 text-slate-600">
                Consistently rated 4.8+ stars by clients
              </p>
            </section>
          </div>
        </aside>
      </div>
    </main>
  );
}
