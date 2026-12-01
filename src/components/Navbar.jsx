import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";

const links = [
  { href: "#projetos", label: "Projetos" },
  { href: "#habilidades", label: "Tecnologias" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-fog/90 backdrop-blur">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
      >
        <a href="#inicio" className="display text-2xl font-extrabold text-navy">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-medium text-navy/80 underline-offset-8 hover:text-cobalt hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-full border-2 border-navy px-4 py-1.5 font-semibold text-navy md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul
          id="menu-mobile"
          className="border-t border-navy/10 bg-fog px-5 pb-4 md:hidden"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg font-medium text-navy"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
