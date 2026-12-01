import { profile } from "../data/profile.js";

export default function Contact() {
  const c = profile.contact;

  const channels = [
    { label: "E-mail", value: c.email, href: `mailto:${c.email}` },
    {
      label: "WhatsApp",
      value: c.whatsappLabel,
      href: `https://wa.me/${c.whatsappNumber}`,
    },
    { label: "LinkedIn", value: c.linkedinLabel, href: c.linkedin },
    { label: "GitHub", value: c.githubLabel, href: c.github },
  ];

  return (
    <section
      id="contato"
      className="on-dark bg-cobalt py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="display max-w-4xl text-5xl font-extrabold md:text-7xl">
          Vamos conversar sobre o seu projeto
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/90">
          Conte o que você precisa. Respondo o mais rápido possível.
        </p>

        <ul className="mt-14 border-t border-white/40">
          {channels.map((ch) => (
            <li key={ch.label} className="border-b border-white/40">
              <a
                href={ch.href}
                target={ch.href.startsWith("http") ? "_blank" : undefined}
                rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex flex-col gap-1 py-6 transition-colors hover:text-marigold sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="text-lg font-medium text-white/85">
                  {ch.label}
                </span>
                <span className="break-all text-2xl font-semibold md:text-3xl">
                  {ch.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
