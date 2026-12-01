import { profile } from "../data/profile.js";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto max-w-6xl px-5 pb-24 pt-16 md:pb-32 md:pt-28"
    >
      {profile.available && (
        <p
          className="rise flex items-center gap-2 text-base font-medium text-navy/80"
          style={{ "--d": "0ms" }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
          Disponível para novos projetos
        </p>
      )}

      <h1
        className="display rise mt-6 max-w-5xl text-[clamp(3.25rem,10vw,8rem)] font-extrabold leading-[0.92] text-navy"
        style={{ "--d": "120ms" }}
      >
        {profile.headline}
      </h1>

      <p
        className="rise mt-8 max-w-3xl text-lg leading-relaxed text-navy/80"
        style={{ "--d": "260ms" }}
      >
        {profile.intro}
      </p>

      <div
        className="rise mt-10 flex flex-wrap gap-4"
        style={{ "--d": "380ms" }}
      >
        <a
          href="#projetos"
          className="rounded-full bg-cobalt px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy"
        >
          Ver projetos
        </a>
        <a
          href="#contato"
          className="rounded-full border-2 border-navy px-7 py-3.5 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
        >
          Falar comigo
        </a>
      </div>
    </section>
  );
}
