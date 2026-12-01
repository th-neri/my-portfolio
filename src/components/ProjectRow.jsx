import BrowserFrame from "./BrowserFrame.jsx";

export default function ProjectRow({ project, reversed }) {
  const { title, description, stack, demo, code, image } = project;

  return (
    <article className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
      <div className={`md:col-span-7 ${reversed ? "md:order-2" : ""}`}>
        <BrowserFrame title={title} image={image} demo={demo} />
      </div>

      <div className={`md:col-span-5 ${reversed ? "md:order-1" : ""}`}>
        <h3 className="display text-4xl font-bold md:text-5xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-white/80">
          {description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias usadas">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/30 px-3 py-1 text-sm text-sky"
            >
              {tech}
            </li>
          ))}
        </ul>

        {(demo || code) && (
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-marigold decoration-2 underline-offset-8 hover:text-marigold"
              >
                Ver demo
              </a>
            )}
            {code && (
              <a
                href={code}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-marigold decoration-2 underline-offset-8 hover:text-marigold"
              >
                Ver código
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
