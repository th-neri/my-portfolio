import { projects } from "../data/projects.js";
import ProjectRow from "./ProjectRow.jsx";

export default function Projects() {
  return (
    <section
      id="projetos"
      className="on-dark bg-navy py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="display max-w-2xl text-5xl font-extrabold md:text-7xl">
          Projetos selecionados
        </h2>
        <p className="mt-5 max-w-xl text-lg text-sky">
          Cada um resolve um problema real. Abra a demo para ver funcionando.
        </p>

        <div className="mt-20 space-y-28">
          {projects.map((project, i) => (
            <ProjectRow
              key={project.title}
              project={project}
              reversed={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
