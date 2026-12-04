import Link from "next/link";
import Image from "next/image";
export default function ProjectCard({
  project: p,
  index,
  large = false,
  compact = false,
}) {
  const href = `/projects/${p.slug}`;
  return (
    <article
      className={
        compact
          ? "grid items-center gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]"
          : `min-w-0 border border-line bg-[#0c0c0c] ${large ? "grid md:col-span-2 md:grid-cols-[1.5fr_1fr]" : "flex flex-col"}`
      }
    >
      <Link
        className={`group relative block aspect-[16/10] overflow-hidden bg-panel ${compact ? "rounded-sm border border-line" : large ? "border-b border-line md:border-b-0 md:border-r" : "border-b border-line"}`}
        href={href}
      >
        <Image
          src={p.image}
          alt={`${p.title} ${p.placeholder ? "illustrative preview" : "website preview"}`}
          fill
          sizes={
            large
              ? "(max-width: 768px) 100vw, 700px"
              : compact
                ? "(max-width: 640px) 100vw, 200px"
                : "(max-width: 768px) 100vw, 570px"
          }
          unoptimized
          className="object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.025]"
        />
        {p.placeholder && (
          <span className="absolute bottom-2 left-2 bg-page/95 px-2 py-1 font-mono text-[10px] text-neutral-200">
            Illustrative preview
          </span>
        )}
      </Link>
      <div
        className={
          compact
            ? "space-y-1.5"
            : "flex flex-1 flex-col justify-center gap-3 p-5 md:p-6"
        }
      >
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {index && `${String(index).padStart(2, "0")} / `}
          {p.category}
        </div>
        <h3
          className={
            compact
              ? "text-lg font-medium tracking-tight"
              : "text-[21px] font-medium leading-snug tracking-tight"
          }
        >
          <Link className="hover:underline" href={href}>
            {p.title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted">{p.description}</p>
        <div
          className={
            compact
              ? "pt-1"
              : "mt-auto flex flex-wrap items-center justify-between gap-3 pt-2"
          }
        >
          {!compact && <span className="text-xs text-muted">● {p.status}</span>}
          <Link
            className="text-sm underline decoration-neutral-600 underline-offset-4 hover:decoration-white"
            href={href}
          >
            {compact ? "View project" : "Case study"} ↗
          </Link>
        </div>
      </div>
    </article>
  );
}
