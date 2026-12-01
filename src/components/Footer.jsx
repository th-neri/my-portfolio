import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="bg-fog px-5 py-8">
      <p className="mx-auto max-w-6xl text-sm text-navy/70">
        © {new Date().getFullYear()} {profile.name}. Feito com React e Tailwind
        CSS.
      </p>
    </footer>
  );
}
