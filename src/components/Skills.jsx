import { profile } from "../data/profile.js";

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="mx-auto max-w-6xl px-5 py-24 md:py-32"
    >
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="display text-5xl font-extrabold text-navy md:text-6xl">
            Tecnologias
          </h2>
          <p className="mt-5 max-w-sm text-lg text-navy/80">
            O que uso para construir cada parte de um projeto.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 md:col-span-8">
          {profile.skills.map((g) => (
            <div key={g.group} className="border-t-2 border-navy pt-4">
              <h3 className="text-xl font-bold text-navy">{g.group}</h3>
              <ul className="mt-4 space-y-2 text-lg text-navy/85">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
