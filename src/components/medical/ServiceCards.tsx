"use client";

import { specialties } from "@/content/medical";
import { Reveal } from "@/components/landing/Reveal";

export function ServiceCards() {
  return (
    <section id="services" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Specialities</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy">Enquiry topics, not confirmed hospital packages</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          These cards list the areas a patient can ask about. A procedure is discussed only after a qualified provider reviews the case. No price is shown, and no hospital partnership is confirmed here.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {specialties.map((item) => (
            <Reveal key={item.id} className="flex h-full flex-col rounded-[20px] border border-line bg-paper p-6">
              <h3 className="font-display text-2xl font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.items.map((procedure) => (
                  <li key={procedure} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-navy">
                    {procedure}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-[14px] border border-blue px-4 text-sm font-semibold text-blue"
                onClick={() => window.dispatchEvent(new CustomEvent("bd-medical-specialty", { detail: item.title }))}
              >
                Ask about {item.title}
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 rounded-[16px] border border-dashed border-line bg-paper px-4 py-4 text-sm leading-6 text-muted">
          Verified provider placeholder: hospital and doctor names will be added only after credentials, international-patient arrangements, and marketing approval are confirmed. Until then, this page does not name a partner.
        </p>
      </div>
    </section>
  );
}
