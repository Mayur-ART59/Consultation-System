"use client";

import { useMemo, useState } from "react";
import { motion, Variants } from "framer-motion";
import { Search, Grid2x2, List, MapPin, Star, ChevronDown, BadgeCheck } from "lucide-react";
import Link from "next/link";

/* ---------------- types & data ---------------- */

type Status = "Available" | "Busy" | "Offline";

type Consultant = {
  id: string;
  name: string;
  title: string;
  rating: number;
  reviews: number;
  city: string;
  state: string;
  hourly: number;
  status: Status;
  initials?: string;
  avatarUrl?: string;
  blurb: string;
};

const DATA: Consultant[] = [
  { id: "1", name: "Dr. Sarah Johnson", title: "Business Strategy", rating: 4.9, reviews: 127, city: "New York", state: "NY", hourly: 150, status: "Available", initials: "DSJ", blurb: "Expert in business strategy and digital transformation with Fortune 500 companies." },
  { id: "2", name: "David Kim", title: "Financial Planning", rating: 4.9, reviews: 203, city: "Chicago", state: "IL", hourly: 200, status: "Available", avatarUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=256&auto=format&fit=crop", blurb: "Certified financial planner with extensive experience in investment strategies, retirement planning, and risk management." },
  { id: "3", name: "Maria García", title: "Product Management", rating: 4.9, reviews: 118, city: "Seattle", state: "WA", hourly: 160, status: "Available", avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop", blurb: "Senior product manager with experience at leading tech companies. Expert in product strategy and growth." },
  { id: "4", name: "Michael Chen", title: "Technology Consulting", rating: 4.8, reviews: 89, city: "San Francisco", state: "CA", hourly: 180, status: "Available", avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=256&auto=format&fit=crop", blurb: "Senior technology consultant with expertise in cloud architecture, AI implementation, and digital platforms." },
  { id: "5", name: "Lisa Thompson", title: "HR & Leadership", rating: 4.8, reviews: 94, city: "Austin", state: "TX", hourly: 130, status: "Available", initials: "LT", blurb: "Human resources expert focused on leadership development, organizational culture, and change management." },
  { id: "6", name: "Dr. Emily Rodriguez", title: "Marketing Strategy", rating: 4.7, reviews: 156, city: "Los Angeles", state: "CA", hourly: 120, status: "Busy", avatarUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&auto=format&fit=crop", blurb: "Digital marketing strategist specializing in brand development, growth marketing, and customer acquisition." },
  { id: "7", name: "Robert Taylor", title: "Sales & Growth", rating: 4.7, reviews: 145, city: "Miami", state: "FL", hourly: 140, status: "Busy", avatarUrl: "https://images.unsplash.com/photo-1546525848-3ce03ca516f6?q=80&w=256&auto=format&fit=crop", blurb: "Sales optimization expert specializing in revenue growth, customer retention strategies, and pipeline design." },
  { id: "8", name: "Dr. James Wilson", title: "Legal Consulting", rating: 4.6, reviews: 71, city: "Boston", state: "MA", hourly: 250, status: "Offline", avatarUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&auto=format&fit=crop", blurb: "Corporate lawyer specializing in business law, intellectual property, and compliance." },
];

const SPECIALIZATIONS = [
  "All",
  "Business Strategy",
  "Financial Planning",
  "Product Management",
  "Technology Consulting",
  "HR & Leadership",
  "Marketing Strategy",
  "Sales & Growth",
  "Legal Consulting",
] as const;

type SortKey = "Highest Rated" | "Lowest Price" | "Highest Price" | "Most Reviews";

/* ---------------- framer variants ---------------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const staggerWrap: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function ConsultantsPage() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState<(typeof SPECIALIZATIONS)[number]>("All");
  const [sort, setSort] = useState<SortKey>("Highest Rated");
  const [grid, setGrid] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let list = DATA.filter((c) =>
      [c.name, c.title, c.city, c.state].join(" ").toLowerCase().includes(q.toLowerCase())
    );
    if (spec !== "All") list = list.filter((c) => c.title === spec);
    const sorter: Record<SortKey, (a: Consultant, b: Consultant) => number> = {
      "Highest Rated": (a, b) => b.rating - a.rating,
      "Lowest Price": (a, b) => a.hourly - b.hourly,
      "Highest Price": (a, b) => b.hourly - a.hourly,
      "Most Reviews": (a, b) => b.reviews - a.reviews,
    };
    return list.sort(sorter[sort]);
  }, [q, spec, sort]);

  return (
    <main>
      <motion.section
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-10"
      >
        <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-semibold text-slate-900 text-center">
          Find Your Expert Consultant
        </motion.h1>
        <motion.p variants={fadeUp} className="text-black text-center mt-4 max-w-3xl mx-auto">
          Connect with top-tier professionals who can help accelerate your business growth and
          solve complex challenges.
        </motion.p>

        {/* Search + filters */}
        <motion.div variants={fadeUp} className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-4 md:p-5 flex items-center gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-gray-900" />
              </div>
              <motion.input
                whileFocus={{ boxShadow: "0 0 0 6px rgba(99,102,241,.18)" }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search consultants, specializations, or keywords..."
                className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 focus:border-indigo-500"
              />
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <ToggleBtn active={grid === "grid"} onClick={() => setGrid("grid")}>
                <Grid2x2 className="h-5 w-5" />
              </ToggleBtn>
              <ToggleBtn active={grid === "list"} onClick={() => setGrid("list")}>
                <List className="h-5 w-5" />
              </ToggleBtn>
            </div>
          </div>

          <div className="px-4 md:px-5 pb-4 md:pb-5 grid md:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-black block mb-2">Specialization</label>
              <div className="relative">
                <motion.select
                  whileFocus={{ boxShadow: "0 0 0 6px rgba(99,102,241,.18)" }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  value={spec}
                  onChange={(e) => setSpec(e.target.value as any)}
                  className="appearance-none w-full h-11 rounded-xl border border-slate-200 pl-4 pr-10 bg-white focus:border-indigo-500"
                >
                  {SPECIALIZATIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </motion.select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-black block mb-2">Sort by</label>
              <div className="relative">
                <motion.select
                  whileFocus={{ boxShadow: "0 0 0 6px rgba(99,102,241,.18)" }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="appearance-none w-full h-11 rounded-xl border border-slate-200 pl-4 pr-10 bg-white focus:border-indigo-500"
                >
                  {(["Highest Rated", "Lowest Price", "Highest Price", "Most Reviews"] as SortKey[]).map(
                    (s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    )
                  )}
                </motion.select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p variants={fadeUp} className="text-black mt-6">
          {filtered.length} consultants found
        </motion.p>

        {/* Cards — staggered when scrolled into view */}
        <motion.div
          variants={staggerWrap}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className={grid === "grid" ? "mt-4 grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "mt-4 flex flex-col gap-8"}
        >
          {filtered.map((c) => (
            <motion.div
              key={c.id}
              variants={cardVariant}
              whileHover={{ y: -6, boxShadow: "0 22px 46px -18px rgba(15,23,42,.25)" }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,.15)]"
            >
              {/* gradient aura on hover */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute -inset-1 rounded-3xl blur">
                  <div className="h-full w-full rounded-3xl bg-gradient-to-r from-indigo-500/15 via-sky-500/15 to-fuchsia-500/15" />
                </div>
              </div>
              {/* thin gradient top edge */}
              <div className="pointer-events-none absolute inset-x-0 -top-1 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-indigo-500 via-sky-500 to-fuchsia-500" />

              <div className="relative p-6">
                <div className="flex items-start gap-5">
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: -2 }}
                    transition={{ type: "spring", stiffness: 250, damping: 14 }}
                  >
                    <Avatar name={c.name} initials={c.initials} url={c.avatarUrl} status={c.status} />
                  </motion.div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold text-slate-900 truncate">{c.name}</h3>
                      <BadgeCheck className="h-4 w-4 text-indigo-500 shrink-0" />
                    </div>
                    <p className="text-sm text-black">{c.title}</p>

                    <div className="mt-2 flex flex-wrap items-center gap-5 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-slate-800">{c.rating.toFixed(1)}</span>
                        <span className="text-black">({c.reviews})</span>
                      </div>
                      <div className="flex items-center gap-1 text-black">
                        <MapPin className="h-4 w-4" />
                        <span>{c.city}, {c.state}</span>
                      </div>

                      <StatusPill status={c.status} />

                      <div className="ml-auto text-slate-900 font-semibold whitespace-nowrap">
                        <span className="text-[22px]">$ {c.hourly}</span>
                        <span className="text-black font-normal"> /hour</span>
                      </div>
                    </div>

                    <p className="mt-3 text-black line-clamp-2">{c.blurb}</p>
                  </div>
                </div>

                                 {/* CTA Buttons - Equally spaced and uniform */}
                 <div className="mt-6 flex items-center justify-between gap-3">
                   <Link href={`/consultants/${c.id}`} className="flex-1">
                     <motion.button
                       whileHover={{ scale: 1.05, y: -2 }}
                       whileTap={{ scale: 0.96 }}
                       transition={{ type: "spring", stiffness: 260, damping: 18 }}
                       className="w-full h-11 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium shadow hover:shadow-md transition text-sm"
                     >
                       View Profile
                     </motion.button>
                   </Link>
                 
                                      <Link href={`/book?id=${c.id}`}>
                     <motion.button
                       whileHover={{ scale: 1.05, y: -2 }}
                       whileTap={{ scale: 0.96 }}
                       transition={{ type: "spring", stiffness: 260, damping: 18 }}
                       className="w-full h-11 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 text-white font-medium shadow hover:shadow-md transition text-sm"
                     >
                       Book Now
                     </motion.button>
                   </Link>
                 </div>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </main>
  );
}

/* ---------------- small UI helpers ---------------- */

function ToggleBtn({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={[
        "h-11 w-11 rounded-xl border flex items-center justify-center transition",
        active ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50",
      ].join(" ")}
    >
      {children}
    </motion.button>
  );
}

function Avatar({
  url,
  initials,
  name,
  status,
}: {
  url?: string;
  initials?: string;
  name: string;
  status: Status;
}) {
  const dot =
    status === "Available" ? "bg-green-500" : status === "Busy" ? "bg-fuchsia-500" : "bg-slate-400";

  const node = url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt={name} className="h-full w-full object-cover" />
  ) : (
    <span className="text-slate-700 text-sm font-semibold">
      {(initials || name.split(" ").map((n) => n[0]).join("")).slice(0, 3).toUpperCase()}
    </span>
  );

  return (
    <div className="relative h-16 w-16 rounded-full ring-2 ring-slate-100 overflow-hidden shrink-0 grid place-items-center bg-slate-200">
      {node}
      <motion.span
        layout
        className={`absolute bottom-0 left-0 h-3.5 w-3.5 rounded-full ring-2 ring-white ${dot}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
      />
    </div>
  );
}

function StatusPill({ status }: { status: Status }) {
  const map: Record<Status, string> = {
    Available: "bg-violet-600 text-white",
    Busy: "bg-fuchsia-600 text-white",
    Offline: "bg-slate-400 text-white",
  };
  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`inline-flex items-center gap-2 px-3 h-7 rounded-full text-sm font-medium ${map[status]}`}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
      {status}
    </motion.span>
  );
}
