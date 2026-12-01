import { profile } from "../data/profile.js";

export default function About() {
  return (
    <section id="sobre" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12">
        <h2 className="display text-5xl font-extrabold text-navy md:col-span-4 md:text-6xl">
          Sobre mim
        </h2>

        <div className="space-y-6 text-xl leading-relaxed text-navy/85 md:col-span-7 md:col-start-6">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
