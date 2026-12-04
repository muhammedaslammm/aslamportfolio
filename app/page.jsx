import { featured, otherProjects } from "@/data/projects";
import { profile, experience, technicalFocus, approach } from "@/data/profile";
import ProjectCard from "@/components/ProjectCard";
import Contact from "@/components/Contact";
import {
  FullStackDiagram,
  MinimalCycleDiagram,
} from "@/components/PortfolioDiagrams";
import FocusIcon from "@/components/FocusIcons";

const section = "border-t border-line py-7 md:py-8";
const heading = "text-[21px] font-medium leading-snug tracking-tight";
const detailRow =
  "grid gap-2 border-t border-line py-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)] sm:gap-4";

function SectionHead({ label, title, description }) {
  return (
    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
      <div>
        {label && (
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            {label}
          </div>
        )}
        <h2 className={heading}>{title}</h2>
      </div>
      {description && (
        <p className="max-w-[330px] text-sm text-muted">{description}</p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main
      id="main"
      className="mx-auto w-[calc(100%-36px)] max-w-[1160px] md:w-[calc(100%-72px)]"
    >
      <section
        id="about"
        className="relative isolate overflow-hidden py-12 md:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 bg-[linear-gradient(#ffffff0b_1px,transparent_1px),linear-gradient(90deg,#ffffff0b_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_80%_25%,black,transparent_75%)]"
        />
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted">
          <span className="size-1.5 rounded-full bg-neutral-200" />
          {profile.title} / {profile.location}
        </div>
        <h1 className="my-4 max-w-[850px] text-[clamp(28px,4.5vw,38px)] font-medium leading-[1.25] tracking-tight">
          Hi, I’m Muhammed Aslam.
          <br />I build software for real-world businesses.
        </h1>
        <div className="max-w-[800px] space-y-3 text-base text-muted">
          <p>{profile.intro}</p>
          <p>{profile.about}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a
            className="border border-neutral-200 bg-neutral-100 px-4 py-2 font-medium text-page hover:bg-neutral-300"
            href="#projects"
          >
            Explore my work
          </a>
          <a
            className="border border-neutral-600 px-4 py-2 hover:bg-panel"
            href={profile.resume || "#contact"}
          >
            {profile.resume ? "Résumé ↗" : "Get in touch ↗"}
          </a>
        </div>
      </section>
      <section id="projects" className={section}>
        <SectionHead
          label="01 / Selected work"
          title="Business applications."
          description="From custom client software to reusable multi-tenant platforms."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i + 1}
              large={i === 0}
            />
          ))}
        </div>
      </section>
      <section className={section}>
        <SectionHead
          label="02 / More work"
          title="Other projects."
          description="Professional contributions and public-facing websites."
        />
        <div className="grid gap-x-8 gap-y-7 lg:grid-cols-1">
          {otherProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} compact />
          ))}
        </div>
      </section>
      <section className={section}>
        <SectionHead label="03 / Experience" title="My journey." />
        <div>
          {experience.map((e) => (
            <article key={e.title} className={detailRow}>
              <span className="font-mono text-xs text-muted">{e.period}</span>
              <div>
                <h3 className="text-base font-medium">{e.title}</h3>
                <p className="my-1 text-sm text-neutral-300">{e.company}</p>
                <p className="max-w-[600px] text-sm text-muted">
                  {e.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={section}>
        <SectionHead label="04 / Technical focus" title="What I work with." />
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.07fr)_minmax(0,1fr)]">
          <article className="flex min-w-0 flex-col justify-between gap-4 border border-line p-4 md:p-5">
            <FullStackDiagram />
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wide text-muted">
                Primary focus
              </p>
              <h3 className="text-[18px] font-medium tracking-tight">
                Full Stack Development
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {technicalFocus.primary.description}
              </p>
            </div>
          </article>
          <div className="grid gap-3 md:grid-rows-3">
            {technicalFocus.supporting.map((item, index) => (
              <article
                key={item.title}
                className="flex min-w-0 flex-col justify-center gap-3 border border-line p-4 md:p-5"
              >
                <FocusIcon index={index} />
                <h3 className="text-base font-medium">
                  {index === 0
                    ? "Business software"
                    : index === 1
                      ? "Application interfaces"
                      : item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={section}>
        <SectionHead label="05 / Approach" title="How I work." />
        <div className="grid gap-5 md:grid-cols-2 md:items-center md:gap-7">
          <MinimalCycleDiagram />
          <div className="max-w-[540px]">
            <h3 className="text-[18px] font-medium tracking-tight">
              {approach.title}
            </h3>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
              {approach.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* <section id="contact" className={section}>
        <h2 className={`${heading} mb-3`}>Get in touch</h2>
        <p className="text-muted">
          Open to development roles and freelance projects.
        </p>
        <a
          className="mt-2 inline-block break-all underline decoration-neutral-600 underline-offset-4 hover:decoration-white"
          href={`mailto:${profile.email}`}
        >
          {profile.email} ↗
        </a>
      </section> */}
      <Contact />
    </main>
  );
}
