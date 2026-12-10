"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DOCTORS = [
  { id: 1, name: "Dr. Reyes", specialty: "Family Medicine", emoji: "🩺", nextSlot: "Today 3:30 PM" },
  { id: 2, name: "Dr. Chen", specialty: "Pediatrics", emoji: "🧸", nextSlot: "Tomorrow 9:00 AM" },
  { id: 3, name: "Dr. Okafor", specialty: "Dermatology", emoji: "🧴", nextSlot: "Fri 11:15 AM" },
];

const SLOTS = ["9:00 AM", "10:30 AM", "1:00 PM", "3:30 PM", "4:45 PM"];

export default function HealthcareDemo() {
  const [doctor, setDoctor] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  const selected = DOCTORS.find((d) => d.id === doctor);

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent-light">Healthcare sample</p>
        <h1 className="text-4xl font-bold text-white">Northside Clinic</h1>
        <p className="mt-3 max-w-2xl text-gray-400">
          A patient booking flow backed by the automations clinics actually need: self-serve
          scheduling, automated reminders that cut no-shows, and intake forms that file themselves.
        </p>
      </div>

      <div className="mb-10 grid gap-3 sm:grid-cols-3">
        {[
          ["📉", "No-show rate", "18% → 6% with automated SMS reminders"],
          ["📋", "Intake forms", "Filled online, synced to patient record"],
          ["🔁", "Recalls", "Annual check-up reminders sent automatically"],
        ].map(([icon, label, text]) => (
          <div key={label} className="rounded-2xl border border-gray-800 bg-surface p-4">
            <div className="mb-1 text-2xl">{icon}</div>
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500">{label}</p>
            <p className="mt-1 text-sm text-gray-300">{text}</p>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!booked ? (
          <motion.div key="flow" exit={{ opacity: 0, y: -10 }}>
            <h2 className="mb-4 text-lg font-semibold text-white">1 · Choose a provider</h2>
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              {DOCTORS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => { setDoctor(d.id); setSlot(null); }}
                  className={`rounded-2xl border p-5 text-left transition ${
                    doctor === d.id ? "border-accent bg-accent/10" : "border-gray-800 bg-surface hover:border-gray-600"
                  }`}
                >
                  <div className="mb-2 text-3xl">{d.emoji}</div>
                  <p className="font-semibold text-white">{d.name}</p>
                  <p className="text-xs text-gray-500">{d.specialty}</p>
                  <p className="mt-2 font-mono text-xs text-emerald-300">Next: {d.nextSlot}</p>
                </button>
              ))}
            </div>

            {doctor && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="mb-4 text-lg font-semibold text-white">2 · Pick a time</h2>
                <div className="mb-8 flex flex-wrap gap-3">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSlot(s)}
                      className={`rounded-full px-5 py-2 font-mono text-sm transition ${
                        slot === s ? "bg-white text-black" : "border border-gray-700 text-gray-300 hover:border-gray-500"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {doctor && slot && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setBooked(true)}
                className="rounded-full bg-accent px-8 py-3 font-medium text-white transition hover:bg-accent-light"
              >
                Confirm appointment →
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center"
          >
            <div className="mb-3 text-5xl">✅</div>
            <h2 className="text-2xl font-bold text-white">Booked with {selected?.name} at {slot}</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-gray-400">
              Behind the scenes, the automation now: adds it to the clinic calendar, sends the
              intake form, schedules SMS reminders at 48h and 2h, and files everything to the
              patient record. Zero front-desk work.
            </p>
            <button onClick={() => { setBooked(false); setDoctor(null); setSlot(null); }} className="mt-6 text-sm text-accent-light hover:underline">
              Book another →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-12 rounded-2xl border border-gray-800 bg-surface p-6">
        <h2 className="mb-2 text-lg font-semibold text-white">What I&apos;d automate here</h2>
        <ul className="grid gap-2 text-sm text-gray-400 md:grid-cols-2">
          <li>→ Self-serve booking synced to provider calendars</li>
          <li>→ SMS/email reminder sequences that slash no-shows</li>
          <li>→ Digital intake forms filed straight to the record system</li>
          <li>→ Recall campaigns for annual visits and follow-ups</li>
        </ul>
      </div>
    </main>
  );
}
