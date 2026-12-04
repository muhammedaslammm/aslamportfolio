import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description } : {};
}
function Preview({ src, alt, caption }) {
  return (
    <figure className="mb-7 mt-3">
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={900}
        unoptimized
        className="h-auto w-full rounded-[5px] border border-line"
      />
    </figure>
  );
}
const heading = "mb-2.5 text-xl font-medium tracking-tight";
export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const highlights = p.highlights;
  return (
    <main
      id="main"
      className="mx-auto w-[calc(100%-36px)] max-w-[1160px] md:w-[calc(100%-72px)] pt-4"
    >
      <Link
        className="text-[13px] text-muted hover:underline"
        href="/#projects"
      >
        ← All projects
      </Link>
      <header className="pb-5 pt-7">
        <span className="text-xs text-muted">
          {p.category} · {p.status}
        </span>
        <h1 className="mb-3 mt-2 text-[clamp(27px,4vw,36px)] font-medium leading-snug tracking-tight">
          {p.title}
        </h1>
        <p className="text-muted">{p.description}</p>
        <p className="mt-2.5 text-[13px] text-muted">{p.role}</p>
        {p.public && (
          <a
            className="mt-2.5 inline-block text-sm underline decoration-neutral-600 underline-offset-4"
            href={p.public}
            target="_blank"
            rel="noreferrer"
          >
            Visit public website ↗
          </a>
        )}
      </header>
      {p.video ? (
        <section className="my-7">
          {/* <h2 className={heading}>Walkthrough</h2> */}
          <video
            className="mb-1.5 mt-3 w-full rounded-[5px] border border-line bg-panel"
            autoPlay
            loop
            playsInline
            preload="metadata"
            poster={p.image}
            src={p.video}
            aria-label={`${p.title} walkthrough`}
          />
        </section>
      ) : (
        <Preview
          src={p.image}
          alt={`${p.title} ${p.placeholder ? "illustrative preview" : "preview"}`}
          caption={
            p.placeholder ? "Illustrative preview — not actual software" : null
          }
        />
      )}

      <section className="my-7">
        <h2 className={heading}>Overview</h2>
        <p className="text-muted">
          {p.problem ? `${p.problem} ${p.solution}` : p.solution}
        </p>
      </section>
      {highlights.length > 0 && (
        <section className="my-7">
          <h2 className={heading}>
            {p.status === "In development"
              ? "Planned direction"
              : "Implementation notes"}
          </h2>
          <dl className="divide-y divide-line border-y border-line">
            {highlights.map(([t, d], i) => (
              <div
                key={t}
                className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 py-4 sm:grid-cols-[28px_155px_minmax(0,1fr)]"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-xs leading-6 text-muted"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <dt className="text-sm font-medium leading-6">{t}</dt>
                <dd className="col-start-2 mt-1 text-sm leading-relaxed text-muted sm:col-start-3 sm:mt-0">
                  {d}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {/* {p.gallery.map((src) => (
        <Preview
          key={src}
          src={src}
          alt={
            p.placeholder
              ? "Illustrative application detail"
              : "Application workflow detail"
          }
          caption={p.placeholder ? "Illustrative workflow preview" : null}
        />
      ))} */}

      {p.tech_stack.length > 0 && (
        <p className="text-[13px] text-muted">
          <span className="mr-2 text-neutral-100">Built with</span>
          {p.tech_stack.join(" · ")}
        </p>
      )}
      <div className="pb-11 pt-7 text-sm">
        <Link
          className="underline decoration-neutral-600 underline-offset-4"
          href="/#projects"
        >
          ← Back to projects
        </Link>
      </div>
    </main>
  );
}
