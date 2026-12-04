import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="mx-auto w-[calc(100%-36px)] max-w-[700px] py-16">
      <h1 className="mb-4 text-3xl font-medium">Project not found.</h1>
      <Link className="underline underline-offset-4" href="/#projects">
        ← Back to work
      </Link>
    </main>
  );
}
