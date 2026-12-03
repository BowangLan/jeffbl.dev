import Image from "next/image";

export function ProjectThumbnail({ project }: { project: Project }) {
  return (
    <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50">
      {project.thumbnail ? (
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes="(min-width: 640px) 400px, calc(100vw - 64px)"
          className="object-contain"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full items-center justify-center px-6 text-center text-xl font-light tracking-tight text-neutral-500"
        >
          {project.title}
        </div>
      )}
    </div>
  );
}
