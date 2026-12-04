import { profile } from "@/data/profile";
export default function Footer() {
  return (
    <footer className="mx-auto flex w-[calc(100%-36px)] max-w-[1160px] flex-col justify-between gap-4 border-t border-line py-7 text-xs text-muted sm:flex-row md:w-[calc(100%-72px)]">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <div className="flex gap-5">
        <a
          className="hover:text-white"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
        {profile.linkedin && (
          <a className="hover:text-white" href={profile.linkedin}>
            LinkedIn ↗
          </a>
        )}
        <a className="hover:text-white" href={`mailto:${profile.email}`}>
          Email ↗
        </a>
      </div>
    </footer>
  );
}
