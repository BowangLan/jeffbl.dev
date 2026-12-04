import { Tag } from "@/components/ui/Tag";
import Link from "next/link";
import { PiArrowUpRightBold, PiGithubLogo } from "react-icons/pi";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group/project flex flex-col">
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
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="text-neutral-500 hover:text-neutral-100 transition-colors duration-300"
          >
            <PiGithubLogo className="size-3.5" />
          </a>
        )}
      </h3>

      <p className="text-sm/normal block mt-2 text-neutral-400 group-hover/project:text-neutral-300 transition-colors duration-300">
        {project.shortDescription}
      </p>

      <div className="flex flex-wrap items-center gap-2 mt-4">
        {project.tags.map((tag) => (
          <Tag key={tag.slug} className="group-hover/project:text-neutral-100">
            {tag.name}
          </Tag>
        ))}
      </div>
    </article>
  );
}
