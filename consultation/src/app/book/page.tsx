"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Check, ArrowLeft, Users, Apple } from "lucide-react";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const slots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
function cn(...xs: (string | false | undefined | null)[]) { return xs.filter(Boolean).join(" "); }
const parseHM = (hm: string) => { const [h, m] = hm.split(":").map(Number); return { h, m }; };
const pad = (n: number) => String(n).padStart(2, "0");

const icsDate = (d: Date) => {
  const yyyy = d.getUTCFullYear();
  const mm = pad(d.getUTCMonth() + 1);
  const dd = pad(d.getUTCDate());
  const HH = pad(d.getUTCHours());
  const MM = pad(d.getUTCMinutes());
  const SS = pad(d.getUTCSeconds());
  return `${yyyy}${mm}${dd}T${HH}${MM}${SS}Z`;
};

function downloadICS(opts: {
  start: Date;
  end: Date;
  title: string;
  description?: string;
  location?: string;
  url?: string;
  organizer?: { name: string; email: string };
  attendeeEmail?: string;
}) {
  const now = new Date();
  const uid = `${Date.now()}@consultpro`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ConsultPro//Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${icsDate(now)}`,
    `DTSTART:${icsDate(opts.start)}`,
    `DTEND:${icsDate(opts.end)}`,
    `SUMMARY:${opts.title}`,
    opts.description ? `DESCRIPTION:${opts.description.replace(/\n/g, "\\n")}` : "DESCRIPTION:",
    opts.location ? `LOCATION:${opts.location}` : "LOCATION:",
    opts.url ? `URL:${opts.url}` : "",
    opts.organizer ? `ORGANIZER;CN=${opts.organizer.name}:mailto:${opts.organizer.email}` : "",
    opts.attendeeEmail ? `ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${opts.attendeeEmail}` : "",
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Consultation reminder",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Consultation-${opts.start.toISOString().slice(0, 10)}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const fmtGCal = (d: Date) =>
  d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

function openGoogleCalendar(start: Date, end: Date, title: string, details: string, location: string) {
  const url =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${fmtGCal(start)}/${fmtGCal(end)}` +
    `&details=${encodeURIComponent(details)}` +
    `&location=${encodeURIComponent(location)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openOutlookCalendar(start: Date, end: Date, title: string, details: string, location: string) {
  const base = "https://outlook.office.com/calendar/0/deeplink/compose";
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: title,
    startdt: start.toISOString(),
    enddt: end.toISOString(),
    body: details,
    location,
  });
  window.open(`${base}?${params.toString()}`, "_blank", "noopener,noreferrer");
}

export default function BookPage() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [durationMin] = useState(60);

  const [loading, setLoading] = useState(false);
  const [successRef, setSuccessRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [eventStart, setEventStart] = useState<Date | null>(null);
  const [eventEnd, setEventEnd] = useState<Date | null>(null);

  const grid = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const lead = first.getDay();
    const days = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: { d: Date; inMonth: boolean }[] = [];
    for (let i = 0; i < lead; i++) cells.push({ d: new Date(viewYear, viewMonth, - (lead - 1 - i)), inMonth: false });
    for (let i = 1; i <= days; i++) cells.push({ d: new Date(viewYear, viewMonth, i), inMonth: true });
    while (cells.length < 42) {
      const last = cells[cells.length - 1].d;
      const n = new Date(last); n.setDate(last.getDate() + 1);
      cells.push({ d: n, inMonth: n.getMonth() === viewMonth });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const monthLabel = `${MONTHS[viewMonth]} ${viewYear}`;
  const isSameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const isPastDate = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const isSlotPast = (s: string) => {
    if (!date) return false;
    const { h, m } = parseHM(s);
    const t = new Date(date); t.setHours(h, m, 0, 0);
    return t < new Date();
  };

  async function mockBook() {
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, ref: `BK-${Date.now().toString().slice(-6)}` };
  }

  async function onBook() {
    if (!date || !slot) return;
    setLoading(true);
    setErrorMsg(null);
    setSuccessRef(null);

    const { h, m } = parseHM(slot);
    const start = new Date(date); start.setHours(h, m, 0, 0);
    const end = new Date(start.getTime() + durationMin * 60000);

    const res = await mockBook();
    setLoading(false);

    if (!res.ok) {
      setErrorMsg("Something went wrong. Please try again.");
      return;
    }

    setSuccessRef(res.ref!);
    setEventStart(start);
    setEventEnd(end);

    try {
      const store = JSON.parse(localStorage.getItem("consultpro_bookings") || "[]");
      store.push({ ref: res.ref, startISO: start.toISOString(), endISO: end.toISOString(), durationMin, consultantId: "dr-sarah-johnson" });
      localStorage.setItem("consultpro_bookings", JSON.stringify(store));
    } catch { }
  }

  const disabledCTA = !date || !slot || loading;

  const title = "Consultation with Dr. Sarah Johnson";
  const description = "Booked via ConsultPro. Please join on time.\nReschedule from your dashboard if needed.";
  const locationStr = "Online – Meeting link will be shared";

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <Link href="/consultants" className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 h-10 text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-100">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span className="font-medium">Back to Consultants</span>
        </Link>
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white">
            <Users size={18} />
          </div>
          <span className="text-xl font-bold">
            <span className="text-indigo-600">Consult</span>
            <span className="text-purple-600">Pro</span>
          </span>
        </Link>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 grid place-items-center text-white">
          <CalendarIcon size={18} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Book a Consultation</h1>
          <p className="text-black">Pick a date & time. Then add it to your calendar.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 flex flex-col h-full rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
          <div className="flex items-center justify-between">
            <button onClick={() => { const d = new Date(viewYear, viewMonth - 1, 1); setViewYear(d.getFullYear()); setViewMonth(d.getMonth()); }} className="rounded-lg p-2 hover:bg-slate-50 border border-transparent hover:border-slate-200" aria-label="Previous month">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="text-lg md:text-xl font-semibold text-slate-900">{monthLabel}</div>
            <button onClick={() => { const d = new Date(viewYear, viewMonth + 1, 1); setViewYear(d.getFullYear()); setViewMonth(d.getMonth()); }} className="rounded-lg p-2 hover:bg-slate-50 border border-transparent hover:border-slate-200" aria-label="Next month">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-7 text-center text-sm text-black">
            {WEEKDAYS.map(d => <div key={d} className="py-2">{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-1 md:gap-2">
            {grid.map(({ d, inMonth }, i) => {
              const disabled = isPastDate(d) || !inMonth;
              const selected = date && isSameDay(d, date);
              const todayMark = isSameDay(d, new Date());
              return (
                <button
                  key={i}
                  disabled={disabled}
                  onClick={() => setDate(d)}
                  className={cn(
                    "aspect-square rounded-xl text-sm md:text-base font-medium transition border",
                    selected ? "bg-indigo-600 text-white border-indigo-600" :
                      todayMark ? "bg-indigo-50 text-indigo-700 border-indigo-100" :
                        "bg-white text-slate-800 border-slate-200 hover:bg-slate-50",
                    disabled && "opacity-40 pointer-events-none"
                  )}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>
        </section>

        <aside className="lg:col-span-5 flex flex-col h-full space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-black text-sm">Selected date</div>
                <div className="text-xl font-semibold text-slate-900">
                  {date ? `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}` : "Pick a date"}
                </div>
              </div>
              <div className="text-black flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {durationMin} min
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {slots.map(s => {
                const active = slot === s;
                const disabled = !date || isSlotPast(s);
                return (
                  <motion.button
                    key={s}
                    whileHover={!disabled ? { y: -2, scale: 1.02 } : undefined}
                    whileTap={!disabled ? { scale: 0.98 } : undefined}
                    disabled={disabled}
                    onClick={() => setSlot(s)}
                    className={cn(
                      "h-12 rounded-xl border font-semibold inline-flex items-center justify-center gap-2",
                      active ? "bg-indigo-600 text-white border-indigo-600 shadow" :
                        "bg-white text-slate-800 border-slate-200 hover:bg-slate-50",
                      disabled && "opacity-40 pointer-events-none"
                    )}
                  >
                    <Clock className="h-4 w-4" />{s}
                  </motion.button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={!date || !slot || loading}
              onClick={onBook}
              className={cn(
                "relative inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold text-white",
                "bg-gradient-to-r from-blue-600 to-indigo-500 shadow",
                (!date || !slot || loading) && "opacity-60 pointer-events-none"
              )}
            >
              <span className="absolute inset-x-2 -bottom-2 h-6 rounded-xl bg-gradient-to-b from-indigo-500/0 to-indigo-500/35 blur-md" />
              {loading ? "Booking..." : (<><Check className="h-5 w-5" />Book Consultation</>)}
            </motion.button>
            <p className="mt-3 text-sm text-black">On success, choose your calendar: Google, Outlook, or Apple (.ics).</p>
            {errorMsg ? <p className="mt-2 text-sm text-red-600">{errorMsg}</p> : null}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-slate-900 grid place-items-center">
                <Apple className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Apple Calendar (.ics) — How to Add</h3>
            </div>

            <ol className="mt-4 space-y-3 text-slate-700 list-decimal list-inside">
              <li>Tap <span className="font-semibold">Apple / .ics</span> after booking.</li>
              <li>When the file opens, choose <span className="font-semibold">Add</span> in Calendar.</li>
              <li>If it downloads instead, open the file from <span className="font-semibold">Files</span> (or Drive) to add it.</li>
              <li>Times are saved in UTC and auto-convert to your local timezone.</li>
              <li>You’ll get a 15-minute reminder by default. Edit in Calendar if needed.</li>
            </ol>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              <div className="font-semibold text-slate-800 mb-2">Troubleshooting</div>
              <ul className="space-y-2 list-disc list-inside">
                <li>If nothing happens, open the <span className="font-semibold">.ics</span> from the Files app and tap <span className="font-semibold">Share → Calendar</span>.</li>
                <li>On macOS, double-click the <span className="font-semibold">.ics</span>, then pick the calendar and click <span className="font-semibold">OK</span>.</li>
              </ul>
            </div>
          </section>
        </aside>
      </div>

      <AnimatePresence>
        {successRef && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/40"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
              <div className="mx-auto h-12 w-12 rounded-full bg-green-100 grid place-items-center">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 text-center">Booking Confirmed</h2>
              <p className="mt-2 text-slate-600 text-center">Reference: <span className="font-semibold">{successRef}</span></p>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-slate-700">Add to Calendar</h3>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    disabled={!eventStart || !eventEnd}
                    onClick={() => eventStart && eventEnd && openGoogleCalendar(eventStart, eventEnd, title, description, locationStr)}
                    className="h-11 rounded-xl border border-slate-200 bg-white font-semibold hover:bg-slate-50 disabled:opacity-50"
                  >
                    Google
                  </button>
                  <button
                    disabled={!eventStart || !eventEnd}
                    onClick={() => eventStart && eventEnd && openOutlookCalendar(eventStart, eventEnd, title, description, locationStr)}
                    className="h-11 rounded-xl border border-slate-200 bg-white font-semibold hover:bg-slate-50 disabled:opacity-50"
                  >
                    Outlook
                  </button>
                  <button
                    disabled={!eventStart || !eventEnd}
                    onClick={() =>
                      eventStart && eventEnd &&
                      downloadICS({
                        start: eventStart,
                        end: eventEnd,
                        title,
                        description,
                        location: locationStr,
                        url: "https://consultpro.example/meet/placeholder",
                        organizer: { name: "ConsultPro", email: "noreply@consultpro.example" },
                        attendeeEmail: "you@example.com",
                      })
                    }
                    className="h-11 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50"
                  >
                    Apple / .ics
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link href="/consultants" className="h-11 rounded-xl border border-slate-200 bg-white font-semibold grid place-items-center hover:bg-slate-50">Back</Link>
                <button onClick={() => setSuccessRef(null)} className="h-11 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">Done</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
