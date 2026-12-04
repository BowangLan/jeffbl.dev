import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { ALL_PROJECTS } from "@/constants/my-data";
import { HERO_WIDTH_2 } from "../v1/v1-constants";
import { V1Frame } from "../v1/v1-frame";

export const metadata = pageMetadata(
  "Projects | Jeffrey Lan",
  "Web, mobile, and desktop projects by Jeffrey Lan, a design engineer in Palo Alto.",
  "/projects"
);

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid w-full gap-x-12 gap-y-10 sm:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

export default function V1ProjectsPage() {
  return (
    <main className="relative w-full pb-16">
      <V1Frame />

      <div className="mx-auto w-full px-8" style={{ maxWidth: HERO_WIDTH_2 }}>
        <nav className="pt-8">
          <Link
            href="/"
            className="text-sm text-neutral-500 hover:text-neutral-100 transition-colors duration-300"
          >
            ← Home
          </Link>
        </nav>

        <header className="pt-10 pb-12">
          <h1 className="text-4xl font-light text-neutral-100">Projects</h1>
        </header>

        <section>
          <ProjectGrid projects={ALL_PROJECTS} />
        </section>
      </div>
    </main>
  );
}
