import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group/project flex flex-col">
      <Link
        href={`/v1/projects/${project.slug}`}
        aria-label={`View ${project.title} project`}
        className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400"
      >
        <ProjectThumbnail project={project} />
      </Link>
      <h3 className="flex items-center gap-2 text-base/normal text-neutral-100">
        <Link
          href={`/v1/projects/${project.slug}`}
          className="hover:underline underline-offset-4 decoration-neutral-600"
        >
          {project.title}
        </Link>
        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${project.title} website`}
            className="text-neutral-500 hover:text-neutral-100 transition-colors duration-300"
          >
            <PiArrowUpRightBold className="size-3.5" />
          </a>
        )}
      </h3>

      <p className="text-sm/normal block mt-2 text-neutral-400 group-hover/project:text-neutral-300 transition-colors duration-300">
        {project.shortDescription}
      </p>

      <div className="flex flex-wrap items-center gap-2 mt-4">
        {project.tags.map((tag) => (
          <span
            key={tag.slug}
            className="flex cursor-default select-none items-center gap-1 rounded-md border border-neutral-700 px-2 py-1 text-xs text-neutral-400 transition-colors duration-300 group-hover/project:border-neutral-500 group-hover/project:text-neutral-100"
          >
            {tag.name}
          </span>
        ))}
      </div>
    </article>
  );
}
