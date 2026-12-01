function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return "seusite.com.br";
  }
}

export default function BrowserFrame({ title, image, demo }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_-24px_rgba(0,0,0,0.65)]">
      <div className="flex items-center gap-3 bg-[#e6ecf7] px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-navy/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-navy/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-navy/25" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-navy/60">
          {demo ? hostOf(demo) : "em breve"}
        </span>
      </div>

      <div className="aspect-[16/10] bg-cobalt">
        {image ? (
          <img
            src={image}
            alt={`Captura de tela do projeto ${title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-8">
            <span className="display text-center text-4xl font-extrabold text-white md:text-5xl">
              {title}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
